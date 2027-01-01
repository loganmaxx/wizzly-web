import {
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hashIpOptional,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";
import {
  createMidtransSnapTransaction,
  generateOrderId,
  generateOrderToken,
  isValidEmail,
  KOFI_CHECKOUT_ENABLED,
  loadEffectivePricing,
  resolveMidtransConfig,
  sanitizeCustomerName,
  sha256Hex,
} from "../../_lib/midtrans";

const CHECKOUT_RATE_WINDOW_SECS = 15 * 60;
const MAX_CHECKOUTS_PER_IP = 5;
const MAX_CHECKOUTS_PER_EMAIL = 3;

export const onRequestOptions = () => handleOptions();

/**
 * GET /api/checkout
 * Public configuration endpoint so the /pro page reads live pricing (including active
 * promos/discounts from D1), Sandbox/Production mode, and Snap.js script metadata.
 */
export const onRequestGet = async ({ env }: PagesContext) => {
  const cfg = resolveMidtransConfig(env);
  const pricing = await loadEffectivePricing(env);
  const kofiConfigured =
    KOFI_CHECKOUT_ENABLED && Boolean((env.KOFI_VERIFICATION_TOKEN ?? "").trim()) && hasValidDb(env);

  return jsonResponse({
    ok: true,
    configured: cfg.configured && hasValidDb(env),
    isSandbox: cfg.isSandbox,
    amountIdr: pricing.finalPriceIdr,
    basePriceIdr: pricing.basePriceIdr,
    promoActive: pricing.promoActive,
    discountType: pricing.discountType,
    effectiveDiscountPercent: pricing.effectiveDiscountPercent,
    savingsIdr: pricing.savingsIdr,
    promoLabel: pricing.promoActive ? pricing.promoLabel : null,
    promoEndsAt: pricing.promoActive ? pricing.promoEndsAt : null,
    currency: "IDR",
    maxDevices: DEFAULT_MAX_DEVICES,
    clientKey: cfg.clientKey || null,
    snapJsUrl: cfg.snapJsUrl,
    emailConfigured: cfg.emailConfigured,
    kofiEnabled: KOFI_CHECKOUT_ENABLED,
    kofiConfigured,
    kofiUrl: pricing.kofiActiveUrl,
    kofiPriceUsd: pricing.kofiFinalPriceUsd,
    kofiBasePriceUsd: pricing.kofiBasePriceUsd,
    kofiPromoActive: pricing.kofiPromoActive,
    kofiPromoLabel: pricing.kofiPromoActive
      ? pricing.kofiPromoLabel || pricing.promoLabel
      : null,
    kofiPromoEndsAt: pricing.kofiPromoActive ? pricing.kofiPromoEndsAt : null,
    kofiEffectiveDiscountPercent: pricing.kofiEffectiveDiscountPercent,
    kofiSavingsUsd: pricing.kofiSavingsUsd,
  });
};

/**
 * POST /api/checkout
 * Creates a pending Wizzly Pro order in D1 and initializes a Midtrans Snap transaction.
 * Price is always resolved server-side from D1 `pro_pricing` (tamper-proof).
 * Body: { email: string, name?: string }
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  const cfg = resolveMidtransConfig(env);
  if (!hasValidDb(env) || !cfg.configured) {
    return jsonResponse(
      {
        ok: false,
        code: "checkout_not_configured",
        message:
          "Midtrans checkout is not configured yet (check D1 binding DB and MIDTRANS_SERVER_KEY).",
      },
      503
    );
  }

  const body = await readJsonBody<{ email?: unknown; name?: unknown }>(request);
  if (!body || !isValidEmail(body.email)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_email",
        message: "Please enter a valid email address for your license receipt.",
      },
      400
    );
  }

  try {
    const pricing = await loadEffectivePricing(env);
    const amountIdr = pricing.finalPriceIdr;

    const email = body.email.trim().toLowerCase();
    const customerName = sanitizeCustomerName(body.name, email);
    const orderId = generateOrderId();
    const orderToken = generateOrderToken();
    const accessTokenHash = await sha256Hex(orderToken);
    const ipHash = await hashIpOptional(request);
    const now = nowUnixSecs();
    const rateCutoff = now - CHECKOUT_RATE_WINDOW_SECS;

    if (ipHash) {
      const ipRow = await env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM orders WHERE ip_hash = ? AND created_at >= ?"
      )
        .bind(ipHash, rateCutoff)
        .first<{ cnt: number }>();
      if (Number(ipRow?.cnt ?? 0) >= MAX_CHECKOUTS_PER_IP) {
        return jsonResponse(
          {
            ok: false,
            code: "rate_limited",
            message: "Too many checkout attempts from this network. Please wait a few minutes and try again.",
          },
          429
        );
      }
    }

    const emailRow = await env.DB.prepare(
      "SELECT COUNT(*) AS cnt FROM orders WHERE LOWER(email) = ? AND status = 'pending' AND created_at >= ?"
    )
      .bind(email, rateCutoff)
      .first<{ cnt: number }>();
    if (Number(emailRow?.cnt ?? 0) >= MAX_CHECKOUTS_PER_EMAIL) {
      return jsonResponse(
        {
          ok: false,
          code: "rate_limited",
          message: "You already have a few pending orders. Please complete one or wait a few minutes.",
        },
        429
      );
    }

    let snap: { snapToken: string; redirectUrl: string };
    try {
      snap = await createMidtransSnapTransaction(cfg, {
        orderId,
        amountIdr,
        email,
        customerName,
        promoLabel: pricing.promoActive ? pricing.promoLabel : null,
      });
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error("[wizzly-checkout] Midtrans Snap error:", detail);
      return jsonResponse(
        {
          ok: false,
          code: "midtrans_error",
          message: "Failed to initialize payment session. Please try again shortly.",
        },
        502
      );
    }

    await env.DB.prepare(
      `INSERT INTO orders (
        order_id, provider, email, customer_name, amount_idr, currency, status,
        snap_token, redirect_url, access_token_hash, ip_hash, created_at, updated_at
      ) VALUES (?, 'midtrans', ?, ?, ?, 'IDR', 'pending', ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        orderId,
        email,
        customerName,
        amountIdr,
        snap.snapToken,
        snap.redirectUrl,
        accessTokenHash,
        ipHash,
        now,
        now
      )
      .run();

    return jsonResponse({
      ok: true,
      orderId,
      orderToken,
      amountIdr,
      basePriceIdr: pricing.basePriceIdr,
      promoActive: pricing.promoActive,
      effectiveDiscountPercent: pricing.effectiveDiscountPercent,
      promoLabel: pricing.promoActive ? pricing.promoLabel : null,
      currency: "IDR",
      maxDevices: DEFAULT_MAX_DEVICES,
      snapToken: snap.snapToken,
      redirectUrl: snap.redirectUrl,
      clientKey: cfg.clientKey || null,
      snapJsUrl: cfg.snapJsUrl,
      isSandbox: cfg.isSandbox,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
