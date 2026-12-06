import {
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  isValidDeviceId,
  jsonResponse,
  LICENSE_REFRESH_INTERVAL_SECS,
  maskLicenseKey,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
  signEntitlementToken,
} from "../../_lib/proCrypto";

interface ActiveLicenseJoinRow {
  license_key: string;
  status: string;
  max_devices: number;
}

interface TrialRow {
  device_id: string;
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

    const activeLic = await env.DB.prepare(
      `SELECT l.license_key, l.status, l.max_devices
       FROM activations a
       INNER JOIN licenses l ON l.license_key = a.license_key
       WHERE a.device_id = ?
       LIMIT 1`
    )
      .bind(deviceId)
      .first<ActiveLicenseJoinRow>();

    if (activeLic && activeLic.status === "active") {
      await env.DB.prepare(
        "UPDATE activations SET last_seen_at = ? WHERE license_key = ? AND device_id = ?"
      )
        .bind(now, activeLic.license_key, deviceId)
        .run();

      const countRow = await env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM activations WHERE license_key = ?"
      )
        .bind(activeLic.license_key)
        .first<{ cnt: number }>();

      const devicesUsed = Number(countRow?.cnt ?? 1);
      const maxDevices = Math.max(1, activeLic.max_devices || DEFAULT_MAX_DEVICES);
      const maskedKey = maskLicenseKey(activeLic.license_key);

      const token = await signEntitlementToken(
        {
          v: 1,
          kind: "license",
          deviceId,
          issuedAt: now,
          expiresAt: null,
          refreshAfter: now + LICENSE_REFRESH_INTERVAL_SECS,
          maskedKey,
          devicesUsed,
          maxDevices,
        },
        env.WIZZLY_PRO_PRIVATE_KEY_B64
      );

      return jsonResponse({
        ok: true,
        active: true,
        state: "active",
        token,
        maskedKey,
        devicesUsed,
        maxDevices,
      });
    }

    // Fallback: check if device has an active 7-day trial
    const trial = await env.DB.prepare(
      "SELECT device_id, expires_at FROM trials WHERE device_id = ?"
    )
      .bind(deviceId)
      .first<TrialRow>();

    if (trial && now < trial.expires_at) {
      const token = await signEntitlementToken(
        {
          v: 1,
          kind: "trial",
          deviceId,
          issuedAt: now,
          expiresAt: trial.expires_at,
          refreshAfter: null,
          maskedKey: null,
          devicesUsed: 1,
          maxDevices: DEFAULT_MAX_DEVICES,
        },
        env.WIZZLY_PRO_PRIVATE_KEY_B64
      );

      return jsonResponse({
        ok: true,
        active: true,
        state: "trial",
        token,
        expiresAt: trial.expires_at,
      });
    }

    return jsonResponse({
      ok: true,
      active: false,
      state: trial ? "trial-expired" : "free",
      revoked: Boolean(activeLic && activeLic.status !== "active"),
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
