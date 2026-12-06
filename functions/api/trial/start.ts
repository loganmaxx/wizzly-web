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
      await env.DB.prepare(
        "INSERT INTO trials (device_id, started_at, expires_at, ip_hash) VALUES (?, ?, ?, ?)"
      )
        .bind(deviceId, now, expiresAt, ipHash)
        .run();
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
