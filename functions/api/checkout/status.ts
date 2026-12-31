import {
  constantTimeEqual,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";
import {
  applyMidtransTransactionState,
  fetchMidtransTransactionStatus,
  grossAmountMatchesOrder,
  OrderRow,
  resolveMidtransConfig,
  sha256Hex,
} from "../../_lib/midtrans";

const MIDTRANS_POLL_COOLDOWN_SECS = 5;

export const onRequestOptions = () => handleOptions();

/**
 * POST /api/checkout/status
 * Authenticates the buyer's browser session with (orderId, orderToken) and returns
 * the current order state — plus the generated Wizzly Pro license key once paid.
 * If the order is still pending in D1, actively polls Midtrans Status API as a
 * resilient fallback in case the webhook arrives a few seconds late.
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  const cfg = resolveMidtransConfig(env);
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "D1 binding DB is not configured." },
      503
    );
  }

  const body = await readJsonBody<{ orderId?: unknown; orderToken?: unknown }>(request);
  const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";
  const orderToken = typeof body?.orderToken === "string" ? body.orderToken.trim() : "";

  if (!orderId || !orderToken || orderId.length > 64 || orderToken.length > 128) {
    return jsonResponse(
      { ok: false, code: "invalid_request", message: "Missing or invalid orderId / orderToken." },
      400
    );
  }

  try {
    const order = await env.DB.prepare("SELECT * FROM orders WHERE order_id = ?")
      .bind(orderId)
      .first<OrderRow>();

    if (!order) {
      return jsonResponse(
        { ok: false, code: "order_not_found", message: "Order not found." },
        404
      );
    }

    const providedHash = await sha256Hex(orderToken);
    if (!constantTimeEqual(providedHash, order.access_token_hash)) {
      return jsonResponse(
        { ok: false, code: "unauthorized", message: "Invalid order access token." },
        401
      );
    }

    let currentOrder = order;
    if (currentOrder.status === "pending" && cfg.configured) {
      const now = nowUnixSecs();
      const pollClaim = await env.DB.prepare(
        "UPDATE orders SET updated_at = ? WHERE order_id = ? AND status = 'pending' AND updated_at <= ?"
      )
        .bind(now, currentOrder.order_id, now - MIDTRANS_POLL_COOLDOWN_SECS)
        .run();

      if ((pollClaim.meta?.changes ?? 0) === 1) {
        try {
          const liveTx = await fetchMidtransTransactionStatus(cfg, currentOrder.order_id);
          if (
            liveTx &&
            liveTx.transaction_status &&
            Boolean(liveTx.gross_amount) &&
            grossAmountMatchesOrder(liveTx.gross_amount, currentOrder.amount_idr)
          ) {
            const applied = await applyMidtransTransactionState(env, currentOrder, liveTx);
            currentOrder = applied.order;
          }
        } catch {
          // Non-fatal: keep returning current D1 state while waiting for webhook.
        }
      }
    }

    return jsonResponse({
      ok: true,
      orderId: currentOrder.order_id,
      status: currentOrder.status,
      amountIdr: currentOrder.amount_idr,
      currency: currentOrder.currency,
      email: currentOrder.email,
      paymentType: currentOrder.payment_type,
      paidAt: currentOrder.paid_at,
      licenseKey: currentOrder.status === "paid" ? currentOrder.license_key : null,
      emailConfigured: cfg.emailConfigured,
      emailSent: Boolean(currentOrder.email_sent_at && currentOrder.email_sent_at > 0),
      emailError: currentOrder.email_error,
      redirectUrl: currentOrder.status === "pending" ? currentOrder.redirect_url : null,
      snapToken: currentOrder.status === "pending" ? currentOrder.snap_token : null,
      isSandbox: cfg.isSandbox,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
