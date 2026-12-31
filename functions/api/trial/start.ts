import {
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hashIpOptional,
  hasValidDb,
  internalErrorResponse,
  isValidDeviceId,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
  signEntitlementToken,
  TRIAL_DURATION_SECS,
} from "../../_lib/proCrypto";

interface TrialRow {
  device_id: string;
  started_at: number;
  expires_at: number;
}

const MAX_TRIALS_PER_IP_PER_WINDOW = 5;
const TRIAL_IP_WINDOW_SECS = 30 * 24 * 60 * 60;

export const onRequestOptions = () => handleOptions();

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env) || !env.WIZZLY_PRO_PRIVATE_KEY_B64) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "Pro server is not configured (check D1 binding DB and secrets)." },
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
    const now = nowUnixSecs();

    const existing = await env.DB.prepare(
      "SELECT device_id, started_at, expires_at FROM trials WHERE device_id = ?"
    )
      .bind(deviceId)
      .first<TrialRow>();

    let expiresAt: number;
    if (existing) {
      if (now >= existing.expires_at) {
        return jsonResponse(
          {
            ok: false,
            code: "trial_already_used",
            message: "The 7-day free trial has already been used on this PC.",
            expiresAt: existing.expires_at,
          },
          409
        );
      }
      // Re-issue valid signed token for the remaining trial window (e.g. after reinstall).
      expiresAt = existing.expires_at;
    } else {
      expiresAt = now + TRIAL_DURATION_SECS;
      const ipHash = await hashIpOptional(request);
      if (ipHash) {
        const cutoff = now - TRIAL_IP_WINDOW_SECS;
        const insertRes = await env.DB.prepare(
          `INSERT INTO trials (device_id, started_at, expires_at, ip_hash)
           SELECT ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM trials WHERE ip_hash = ? AND started_at >= ?) < ?`
        )
          .bind(
            deviceId,
            now,
            expiresAt,
            ipHash,
            ipHash,
            cutoff,
            MAX_TRIALS_PER_IP_PER_WINDOW
          )
          .run();

        if ((insertRes.meta?.changes ?? 0) === 0) {
          return jsonResponse(
            {
              ok: false,
              code: "trial_ip_limit_reached",
              message:
                "Too many free trials have been started from this network recently. Please try again later or contact support.",
            },
            429
          );
        }
      } else {
        await env.DB.prepare(
          "INSERT INTO trials (device_id, started_at, expires_at, ip_hash) VALUES (?, ?, ?, ?)"
        )
          .bind(deviceId, now, expiresAt, null)
          .run();
      }
    }

    const token = await signEntitlementToken(
      {
        v: 1,
        kind: "trial",
        deviceId,
        issuedAt: now,
        expiresAt,
        refreshAfter: null,
        maskedKey: null,
        devicesUsed: 1,
        maxDevices: DEFAULT_MAX_DEVICES,
      },
      env.WIZZLY_PRO_PRIVATE_KEY_B64
    );

    return jsonResponse({
      ok: true,
      state: "trial",
      token,
      expiresAt,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
