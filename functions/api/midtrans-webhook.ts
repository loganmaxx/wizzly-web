import {
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  PagesContext,
  readJsonBody,
} from "../_lib/proCrypto";
import {
  applyMidtransTransactionState,
  grossAmountMatchesOrder,
  MidtransTransactionPayload,
  OrderRow,
  resolveMidtransConfig,
  verifyMidtransSignature,
} from "../_lib/midtrans";

export const onRequestOptions = () => handleOptions();

export const onRequestGet = () =>
  jsonResponse({ ok: true, service: "wizzly-midtrans-webhook" });

export const onRequestHead = () => new Response(null, { status: 200 });

/**
 * POST /api/midtrans-webhook
 * Receives Midtrans HTTP payment notifications, verifies SHA-512 signature_key,
 * enforces idempotency per order_id, generates a Wizzly Pro license key in D1,
 * and triggers optional Resend email delivery.
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  const cfg = resolveMidtransConfig(env);
  if (!hasValidDb(env) || !cfg.configured) {
    return jsonResponse(
      {
        ok: false,
        code: "webhook_not_configured",
        message: "D1 binding DB or MIDTRANS_SERVER_KEY is not configured.",
      },
      503
    );
  }

  const payload = await readJsonBody<MidtransTransactionPayload>(request);
  if (!payload) {
    return jsonResponse(
      { ok: false, code: "invalid_json", message: "Invalid webhook JSON body." },
      400
    );
  }

  const orderId = typeof payload.order_id === "string" ? payload.order_id.trim() : "";
  const statusCode =
    payload.status_code !== undefined && payload.status_code !== null
      ? String(payload.status_code).trim()
      : "";
  const grossAmount =
    payload.gross_amount !== undefined && payload.gross_amount !== null
      ? String(payload.gross_amount).trim()
      : "";
  const signatureKey =
    typeof payload.signature_key === "string" ? payload.signature_key.trim() : "";

  if (!orderId || !statusCode || !grossAmount || !signatureKey) {
    return jsonResponse(
      {
        ok: false,
        code: "missing_fields",
        message: "Missing required Midtrans notification fields.",
      },
      400
    );
  }

  // Verify Midtrans SHA-512 signature: SHA512(order_id + status_code + gross_amount + server_key)
  const validSig = await verifyMidtransSignature({
    orderId,
    statusCode,
    grossAmount,
    serverKey: cfg.serverKey,
    signatureKey,
  });

  if (!validSig) {
    return jsonResponse(
      { ok: false, code: "invalid_signature", message: "Invalid Midtrans signature_key." },
      401
    );
  }

  // Midtrans Dashboard's "Test notification URL" button sends order_id like
  // "payment_notif_test" or "payment_notif_test_...". Acknowledge with 200 right
  // after signature verification without touching the orders table.
  if (orderId.startsWith("payment_notif_test")) {
    return jsonResponse({
      ok: true,
      ignored: true,
      reason: "midtrans_test_notification",
    });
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

    if (!grossAmountMatchesOrder(grossAmount, order.amount_idr)) {
      return jsonResponse(
        {
          ok: false,
          code: "amount_mismatch",
          message: "Notification gross_amount does not match expected order total.",
        },
        400
      );
    }

    const result = await applyMidtransTransactionState(env, order, payload);

    return jsonResponse({
      ok: true,
      orderId: result.order.order_id,
      status: result.order.status,
      licenseIssued: Boolean(result.order.license_key),
      licenseNewlyCreated: result.licenseNewlyCreated,
      emailSent: result.emailSent,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
