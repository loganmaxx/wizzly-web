import {
  constantTimeEqual,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";
import {
  OrderRow,
  resolveMidtransConfig,
  sendLicenseEmailIfConfigured,
  sha256Hex,
} from "../../_lib/midtrans";

export const onRequestOptions = () => handleOptions();

/**
 * POST /api/checkout/resend
 * Resends the Wizzly Pro license key email for a paid order (60-second cooldown).
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  const cfg = resolveMidtransConfig(env);
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "D1 binding DB is not configured." },
      503
    );
  }

  if (!cfg.emailConfigured) {
    return jsonResponse(
      {
        ok: false,
        code: "email_not_configured",
        message: "Automatic email delivery is not configured on the server yet.",
      },
      503
    );
  }

  const body = await readJsonBody<{ orderId?: unknown; orderToken?: unknown }>(request);
  const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";
  const orderToken = typeof body?.orderToken === "string" ? body.orderToken.trim() : "";

  if (!orderId || !orderToken) {
    return jsonResponse(
      { ok: false, code: "invalid_request", message: "Missing orderId or orderToken." },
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

    if (order.status !== "paid" || !order.license_key) {
      return jsonResponse(
        { ok: false, code: "order_not_paid", message: "License is only available for paid orders." },
        409
      );
    }

    const res = await sendLicenseEmailIfConfigured(env, order, { forceResend: true });
    if (res.cooldown) {
      return jsonResponse(
        {
          ok: false,
          code: "cooldown",
          message: "Please wait 60 seconds before requesting another email.",
        },
        429
      );
    }
    if (!res.sent) {
      if (res.error) {
        console.error("[wizzly-checkout-resend] Resend error:", res.error);
      }
      return jsonResponse(
        {
          ok: false,
          code: "email_failed",
          message: "Failed to send license email. Please try again shortly.",
        },
        502
      );
    }

    return jsonResponse({
      ok: true,
      emailSent: true,
      email: order.email,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
