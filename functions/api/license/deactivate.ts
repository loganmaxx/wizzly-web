import {
  handleOptions,
  isValidDeviceId,
  jsonResponse,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";

export const onRequestOptions = () => handleOptions();

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!env.DB) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "Pro server is not configured" },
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

  const deviceId = body.deviceId.trim().toLowerCase();
  const res = await env.DB.prepare("DELETE FROM activations WHERE device_id = ?")
    .bind(deviceId)
    .run();

  return jsonResponse({
    ok: true,
    released: (res.meta?.changes ?? 0) > 0,
  });
};
