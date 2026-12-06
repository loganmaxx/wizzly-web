import {
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  isValidDeviceId,
  jsonResponse,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";

export const onRequestOptions = () => handleOptions();

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "Pro server is not configured (check D1 binding DB)." },
      503
    );
  }

  const body = await readJsonBody<{ deviceId?: unknown }>(request);
  if (!body || !isValidDeviceId(body.deviceId)) {
    return jsonResponse(
      { ok: false, code: "invalid_device_id", message: "Invalid device ID" },
      400
    );
  }

  try {
    const deviceId = body.deviceId.trim().toLowerCase();
    const res = await env.DB.prepare("DELETE FROM activations WHERE device_id = ?")
      .bind(deviceId)
      .run();

    return jsonResponse({
      ok: true,
      released: (res.meta?.changes ?? 0) > 0,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
