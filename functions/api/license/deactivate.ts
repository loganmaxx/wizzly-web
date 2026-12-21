import {
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  isValidDeviceId,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";

const MAX_SELF_DEACTIVATIONS_PER_WINDOW = 2;
const DEACTIVATE_WINDOW_DAYS = 30;
const DEACTIVATE_WINDOW_SECS = DEACTIVATE_WINDOW_DAYS * 24 * 60 * 60;

async function ensureDeactivationLogsTable(env: PagesContext["env"]) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS deactivation_logs (
       id             INTEGER PRIMARY KEY AUTOINCREMENT,
       license_key    TEXT NOT NULL,
       device_id      TEXT NOT NULL,
       deactivated_at INTEGER NOT NULL
     )`
  ).run();
  await env.DB.prepare(
    "CREATE INDEX IF NOT EXISTS idx_deactivation_logs_key_time ON deactivation_logs(license_key, deactivated_at)"
  ).run();
}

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
    const existing = await env.DB.prepare(
      "SELECT license_key FROM activations WHERE device_id = ? LIMIT 1"
    )
      .bind(deviceId)
      .first<{ license_key: string }>();

    if (!existing) {
      return jsonResponse({
        ok: true,
        released: false,
      });
    }

    const now = nowUnixSecs();
    const cutoff = now - DEACTIVATE_WINDOW_SECS;

    await ensureDeactivationLogsTable(env);

    const recentRow = await env.DB.prepare(
      "SELECT COUNT(*) AS cnt FROM deactivation_logs WHERE license_key = ? AND deactivated_at >= ?"
    )
      .bind(existing.license_key, cutoff)
      .first<{ cnt: number }>();

    const recentCount = Number(recentRow?.cnt ?? 0);
    if (recentCount >= MAX_SELF_DEACTIVATIONS_PER_WINDOW) {
      return jsonResponse(
        {
          ok: false,
          code: "deactivate_limit_reached",
          message: `Self-deactivation limit (${MAX_SELF_DEACTIVATIONS_PER_WINDOW} times per ${DEACTIVATE_WINDOW_DAYS} days) reached for this license. Contact support if you need to transfer PCs.`,
          limit: MAX_SELF_DEACTIVATIONS_PER_WINDOW,
          windowDays: DEACTIVATE_WINDOW_DAYS,
        },
        429
      );
    }

    const res = await env.DB.prepare("DELETE FROM activations WHERE device_id = ?")
      .bind(deviceId)
      .run();

    const released = (res.meta?.changes ?? 0) > 0;
    if (released) {
      await env.DB.prepare(
        "INSERT INTO deactivation_logs (license_key, device_id, deactivated_at) VALUES (?, ?, ?)"
      )
        .bind(existing.license_key, deviceId, now)
        .run();
    }

    return jsonResponse({
      ok: true,
      released,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
