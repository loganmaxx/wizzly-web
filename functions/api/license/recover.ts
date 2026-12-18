import {
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";
import {
  applyMidtransTransactionState,
  fetchMidtransTransactionStatus,
  grossAmountMatchesOrder,
  isValidEmail,
  OrderRow,
  resolveMidtransConfig,
} from "../../_lib/midtrans";

export const onRequestOptions = () => handleOptions();

interface LicenseInfoRow {
  status: string;
  max_devices: number;
}

interface CountRow {
  cnt: number;
}

function normalizeOrderId(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

/**
 * POST /api/license/recover
 * Securely recovers a buyer's Wizzly Pro license key using BOTH their purchase
 * email AND Order/Transaction ID (Midtrans WIZZ-YYYYMMDD-XXXXXX or Ko-fi
 * Transaction ID / KOFI-...). Prevents key lookup by email alone.
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "D1 binding DB is not configured." },
      503
    );
  }

  const body = await readJsonBody<{ email?: unknown; orderId?: unknown }>(request);
  if (!body || !isValidEmail(body.email)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_email",
        message: "Masukkan alamat email yang digunakan saat pembelian.",
      },
      400
    );
  }

  const orderId = normalizeOrderId(body.orderId);
  const looksValidMidtrans = /^WIZZ-[A-Z0-9-]{6,32}$/.test(orderId);
  const looksValidKofi = /^(KOFI-)?[A-Z0-9-]{8,64}$/.test(orderId);
  if (!looksValidMidtrans && !looksValidKofi) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_order_id",
        message:
          "Format Order / Transaction ID tidak valid (contoh: WIZZ-20261213-XXXXXX atau Ko-fi Transaction ID).",
      },
      400
    );
  }

  try {
    const email = body.email.trim().toLowerCase();
    const kofiPrefixed = orderId.startsWith("KOFI-") ? orderId : `KOFI-${orderId}`;
    const order = await env.DB.prepare(
      `SELECT * FROM orders
       WHERE LOWER(email) = ?
         AND (
           UPPER(order_id) = ?
           OR UPPER(order_id) = ?
           OR UPPER(COALESCE(transaction_id, '')) = ?
         )
       LIMIT 1`
    )
      .bind(email, orderId, kofiPrefixed, orderId)
      .first<OrderRow>();

    if (!order) {
      return jsonResponse(
        {
          ok: false,
          code: "order_not_found",
          message:
            "Order / Transaction ID dan email tidak cocok. Pastikan keduanya sama persis dengan bukti pembayaran Midtrans atau Ko-fi.",
        },
        404
      );
    }

    let currentOrder = order;
    const cfg = resolveMidtransConfig(env);
    if (
      currentOrder.provider === "midtrans" &&
      currentOrder.status === "pending" &&
      cfg.configured
    ) {
      try {
        const liveTx = await fetchMidtransTransactionStatus(cfg, currentOrder.order_id);
        if (
          liveTx &&
          liveTx.transaction_status &&
          (!liveTx.gross_amount || grossAmountMatchesOrder(liveTx.gross_amount, currentOrder.amount_idr))
        ) {
          const applied = await applyMidtransTransactionState(env, currentOrder, liveTx);
          currentOrder = applied.order;
        }
      } catch {
        // Non-fatal: return current D1 order status
      }
    }

    let licenseStatus: string | null = null;
    let maxDevices = DEFAULT_MAX_DEVICES;
    let devicesUsed = 0;

    if (currentOrder.status === "paid" && currentOrder.license_key) {
      const lic = await env.DB.prepare(
        "SELECT status, max_devices FROM licenses WHERE license_key = ?"
      )
        .bind(currentOrder.license_key)
        .first<LicenseInfoRow>();
      if (lic) {
        licenseStatus = lic.status;
        maxDevices = Math.max(1, Number(lic.max_devices) || DEFAULT_MAX_DEVICES);
      }

      const act = await env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM activations WHERE license_key = ?"
      )
        .bind(currentOrder.license_key)
        .first<CountRow>();
      devicesUsed = Number(act?.cnt ?? 0) || 0;
    }

    return jsonResponse({
      ok: true,
      orderId: currentOrder.order_id,
      provider: currentOrder.provider,
      email: currentOrder.email,
      status: currentOrder.status,
      amountIdr: currentOrder.amount_idr,
      currency: currentOrder.currency,
      paymentType: currentOrder.payment_type,
      paidAt: currentOrder.paid_at,
      licenseKey: currentOrder.status === "paid" ? currentOrder.license_key : null,
      licenseStatus,
      devicesUsed,
      maxDevices,
      redirectUrl: currentOrder.status === "pending" ? currentOrder.redirect_url : null,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
