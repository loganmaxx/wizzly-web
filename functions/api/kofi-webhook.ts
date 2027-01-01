import {
  constantTimeEqual,
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hashIpOptional,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
} from "../_lib/proCrypto";
import {
  DEFAULT_KOFI_PRO_ITEM_CODE,
  DEFAULT_KOFI_PRO_MIN_USD,
  DEFAULT_KOFI_PRO_URL,
  generateAndInsertLicenseForOrder,
  generateOrderToken,
  isValidEmail,
  KOFI_CHECKOUT_ENABLED,
  loadEffectivePricing,
  OrderRow,
  sanitizeCustomerName,
  sendLicenseEmailIfConfigured,
  sha256Hex,
} from "../_lib/midtrans";

export { DEFAULT_KOFI_PRO_ITEM_CODE, DEFAULT_KOFI_PRO_MIN_USD, DEFAULT_KOFI_PRO_URL };

const KOFI_TEST_TRANSACTION_ID = "00000000-1111-2222-3333-444444444444";

interface KofiShopItem {
  direct_link_code?: string;
  variation_name?: string | null;
  quantity?: number | string;
}

interface KofiWebhookPayload {
  verification_token?: string;
  message_id?: string;
  timestamp?: string;
  type?: string;
  is_public?: boolean;
  from_name?: string;
  message?: string | null;
  amount?: string | number;
  url?: string;
  email?: string;
  currency?: string;
  is_subscription_payment?: boolean;
  is_first_subscription_payment?: boolean;
  kofi_transaction_id?: string;
  shop_items?: KofiShopItem[] | null;
  tier_name?: string | null;
}

async function parseKofiPayload(request: Request): Promise<KofiWebhookPayload | null> {
  const contentType = (request.headers.get("Content-Type") ?? "").toLowerCase();
  const rawBody = await request.text().catch(() => "");
  if (!rawBody.trim()) return null;

  // Ko-fi officially posts application/x-www-form-urlencoded with a `data` JSON field.
  // Also accept direct application/json for local/automated webhook tests.
  if (contentType.includes("application/json")) {
    try {
      const parsed = JSON.parse(rawBody) as KofiWebhookPayload & { data?: string | KofiWebhookPayload };
      if (parsed && typeof parsed.data === "string") {
        return JSON.parse(parsed.data) as KofiWebhookPayload;
      }
      if (parsed && typeof parsed.data === "object" && parsed.data !== null) {
        return parsed.data;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  try {
    const params = new URLSearchParams(rawBody);
    const dataField = params.get("data");
    if (dataField) {
      return JSON.parse(dataField) as KofiWebhookPayload;
    }
    // Fallback if caller sent raw JSON without JSON Content-Type header.
    return JSON.parse(rawBody) as KofiWebhookPayload;
  } catch {
    return null;
  }
}

export const onRequestOptions = () => handleOptions();

export const onRequestGet = () =>
  jsonResponse({
    ok: true,
    service: "wizzly-kofi-webhook",
    enabled: KOFI_CHECKOUT_ENABLED,
  });

export const onRequestHead = () => new Response(null, { status: 200 });

/**
 * POST /api/kofi-webhook
 * Receives Ko-fi Shop Order notifications (`application/x-www-form-urlencoded` with `data=<json>`),
 * verifies `verification_token` in constant time, filters for Wizzly Pro item code,
 * enforces race-safe idempotency per `kofi_transaction_id`, creates a `WIZZ-PRO-XXXX-XXXX`
 * license in D1, and sends it to the buyer's email via Resend.
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!KOFI_CHECKOUT_ENABLED) {
    return jsonResponse(
      {
        ok: false,
        code: "kofi_disabled",
        message: "Ko-fi checkout and webhook are temporarily disabled.",
      },
      503
    );
  }

  const expectedToken = (env.KOFI_VERIFICATION_TOKEN ?? "").trim();
  if (!hasValidDb(env) || !expectedToken) {
    return jsonResponse(
      {
        ok: false,
        code: "webhook_not_configured",
        message: "D1 binding DB or KOFI_VERIFICATION_TOKEN is not configured.",
      },
      503
    );
  }

  const payload = await parseKofiPayload(request);
  if (!payload || typeof payload !== "object") {
    return jsonResponse(
      { ok: false, code: "invalid_payload", message: "Invalid Ko-fi webhook payload." },
      400
    );
  }

  const providedToken =
    typeof payload.verification_token === "string" ? payload.verification_token.trim() : "";
  if (!providedToken || !constantTimeEqual(providedToken, expectedToken)) {
    return jsonResponse(
      { ok: false, code: "invalid_token", message: "Invalid Ko-fi verification_token." },
      401
    );
  }

  const txId =
    (typeof payload.kofi_transaction_id === "string" ? payload.kofi_transaction_id.trim() : "") ||
    (typeof payload.message_id === "string" ? payload.message_id.trim() : "");

  // Acknowledge Ko-fi's built-in "Send Test" button cleanly without touching D1.
  if (txId === KOFI_TEST_TRANSACTION_ID) {
    return jsonResponse({
      ok: true,
      ignored: true,
      reason: "kofi_test_notification",
    });
  }

  const eventType = typeof payload.type === "string" ? payload.type.trim() : "";
  if (eventType !== "Shop Order") {
    // Return 200 OK so Ko-fi does not retry normal donations/tips.
    return jsonResponse({
      ok: true,
      ignored: true,
      reason: "non_shop_order",
      type: eventType || null,
    });
  }

  const livePricing = await loadEffectivePricing(env);
  const envItemCode = (env.KOFI_PRO_ITEM_CODE ?? "").trim().toLowerCase();
  const allowedItemCodes = new Set(
    [
      livePricing.kofiItemCode,
      ...livePricing.kofiPreviousItemCodes,
      envItemCode,
    ]
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean)
  );
  if (allowedItemCodes.size === 0) {
    allowedItemCodes.add(DEFAULT_KOFI_PRO_ITEM_CODE);
  }

  const shopItems = Array.isArray(payload.shop_items) ? payload.shop_items : [];
  const matchedItems = shopItems.filter(
    (item) =>
      typeof item?.direct_link_code === "string" &&
      allowedItemCodes.has(item.direct_link_code.trim().toLowerCase())
  );

  if (matchedItems.length === 0) {
    return jsonResponse({
      ok: true,
      ignored: true,
      reason: "item_code_mismatch",
    });
  }

  const currency = (typeof payload.currency === "string" ? payload.currency : "USD")
    .trim()
    .toUpperCase();
  const amountNum = Number(payload.amount);
  const minUsd = livePricing.kofiWebhookMinUsd;

  if (currency !== "USD" || !Number.isFinite(amountNum) || amountNum + 0.01 < minUsd) {
    return jsonResponse(
      {
        ok: false,
        code: "amount_mismatch",
        message: `Expected at least $${minUsd.toFixed(2)} USD for Wizzly Pro.`,
      },
      400
    );
  }

  if (!txId || txId.length > 96) {
    return jsonResponse(
      { ok: false, code: "missing_transaction_id", message: "Missing kofi_transaction_id." },
      400
    );
  }

  if (!isValidEmail(payload.email)) {
    return jsonResponse(
      { ok: false, code: "invalid_email", message: "Missing or invalid buyer email." },
      400
    );
  }

  const email = payload.email.trim().toLowerCase();
  const customerName = sanitizeCustomerName(payload.from_name, email);
  const orderId = `KOFI-${txId.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 56)}`;
  const amountCents = Math.round(amountNum * 100);
  const requestedQty = matchedItems.reduce((sum, item) => {
    const q = Math.max(1, Math.round(Number(item.quantity) || 1));
    return sum + q;
  }, 0);
  const paidQty = Math.max(1, Math.min(5, requestedQty, Math.floor((amountNum + 0.05) / minUsd)));
  const maxDevices = DEFAULT_MAX_DEVICES * paidQty;

  try {
    const now = nowUnixSecs();
    const accessTokenHash = await sha256Hex(generateOrderToken());
    const ipHash = await hashIpOptional(request);
    const receiptUrl =
      typeof payload.url === "string" && payload.url.trim().startsWith("https://")
        ? payload.url.trim().slice(0, 240)
        : livePricing.kofiActiveUrl;

    await env.DB.prepare(
      `INSERT OR IGNORE INTO orders (
        order_id, provider, email, customer_name, amount_idr, currency, status,
        payment_type, transaction_id, redirect_url, access_token_hash, ip_hash,
        created_at, updated_at
      ) VALUES (?, 'kofi', ?, ?, ?, ?, 'pending', 'kofi_shop', ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        orderId,
        email,
        customerName,
        amountCents,
        currency,
        txId,
        receiptUrl,
        accessTokenHash,
        ipHash,
        now,
        now
      )
      .run();

    const order = await env.DB.prepare("SELECT * FROM orders WHERE order_id = ?")
      .bind(orderId)
      .first<OrderRow>();

    if (!order) {
      return internalErrorResponse(new Error("Failed to load Ko-fi order after insert."));
    }

    if (order.status === "refunded") {
      return jsonResponse({
        ok: true,
        orderId: order.order_id,
        status: order.status,
        licenseIssued: false,
        licenseNewlyCreated: false,
        emailSent: false,
      });
    }

    let finalOrder = order;
    let licenseNewlyCreated = false;

    if (!order.license_key) {
      const existingLicense = await env.DB.prepare(
        "SELECT license_key FROM licenses WHERE order_id = ? LIMIT 1"
      )
        .bind(order.order_id)
        .first<{ license_key: string }>();

      let candidateKey: string;
      let insertedFreshKey = false;
      if (existingLicense?.license_key) {
        candidateKey = existingLicense.license_key;
      } else {
        candidateKey = await generateAndInsertLicenseForOrder(env, order, "USD", now, {
          note: `Ko-fi Shop ($${(amountCents / 100).toFixed(2)} USD${paidQty > 1 ? ` ×${paidQty}` : ""})`,
          maxDevices,
        });
        insertedFreshKey = true;
      }

      const claim = await env.DB.prepare(
        `UPDATE orders
         SET status = 'paid',
             license_key = ?,
             payment_type = COALESCE(payment_type, 'kofi_shop'),
             transaction_id = COALESCE(transaction_id, ?),
             paid_at = COALESCE(paid_at, ?),
             updated_at = ?
         WHERE order_id = ? AND license_key IS NULL`
      )
        .bind(candidateKey, txId, now, now, order.order_id)
        .run();

      if ((claim.meta?.changes ?? 0) === 1) {
        licenseNewlyCreated = insertedFreshKey;
      } else if (insertedFreshKey) {
        // Another concurrent Ko-fi webhook won the race; clean up our unattached orphan key.
        await env.DB.prepare("DELETE FROM licenses WHERE license_key = ?")
          .bind(candidateKey)
          .run();
      }

      const reloaded = await env.DB.prepare("SELECT * FROM orders WHERE order_id = ?")
        .bind(order.order_id)
        .first<OrderRow>();
      if (reloaded) {
        finalOrder = reloaded;
      }
    } else if (order.status !== "paid") {
      await env.DB.prepare(
        "UPDATE orders SET status = 'paid', paid_at = COALESCE(paid_at, ?), updated_at = ? WHERE order_id = ?"
      )
        .bind(now, now, order.order_id)
        .run();
      finalOrder = { ...order, status: "paid", paid_at: order.paid_at ?? now, updated_at: now };
    }

    const emailRes = await sendLicenseEmailIfConfigured(env, finalOrder);

    return jsonResponse({
      ok: true,
      orderId: finalOrder.order_id,
      status: finalOrder.status,
      licenseIssued: Boolean(finalOrder.license_key),
      licenseNewlyCreated,
      emailSent:
        emailRes.sent || Boolean(finalOrder.email_sent_at && finalOrder.email_sent_at > 0),
      emailError: emailRes.error ?? null,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
