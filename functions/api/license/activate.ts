import {
  DEFAULT_MAX_DEVICES,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  isValidDeviceId,
  isValidLicenseKey,
  jsonResponse,
  LICENSE_REFRESH_INTERVAL_SECS,
  maskLicenseKey,
  normalizeLicenseKey,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
  signEntitlementToken,
} from "../../_lib/proCrypto";

interface LicenseRow {
  license_key: string;
  status: string;
  max_devices: number;
}

interface ActivationRow {
  license_key: string;
  device_id: string;
}

export const onRequestOptions = () => handleOptions();

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env) || !env.WIZZLY_PRO_PRIVATE_KEY_B64) {
    return jsonResponse(
      { ok: false, code: "server_not_configured", message: "Pro server is not configured (check D1 binding DB and secrets)." },
      503
    );
  }

  const body = await readJsonBody<{
    key?: unknown;
    deviceId?: unknown;
    deviceName?: unknown;
  }>(request);

  if (!body || !isValidDeviceId(body.deviceId)) {
    return jsonResponse(
      { ok: false, code: "invalid_device_id", message: "Invalid device ID" },
      400
    );
  }

  const key = normalizeLicenseKey(body.key);
  if (!isValidLicenseKey(key)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_key_format",
        message: "Use format WIZZ-XXXX-XXXX-XXXX (letters & numbers).",
      },
      400
    );
  }

  try {
    const deviceId = body.deviceId.trim().toLowerCase();
    const deviceName =
      typeof body.deviceName === "string" ? body.deviceName.trim().slice(0, 80) : null;
    const now = nowUnixSecs();

    const license = await env.DB.prepare(
      "SELECT license_key, status, max_devices FROM licenses WHERE license_key = ?"
    )
      .bind(key)
      .first<LicenseRow>();

    if (!license) {
      return jsonResponse(
        { ok: false, code: "key_not_found", message: "License key not found." },
        404
      );
    }

    if (license.status !== "active") {
      return jsonResponse(
        { ok: false, code: "key_revoked", message: "This license key has been revoked." },
        403
      );
    }

    const maxDevices = Math.max(1, license.max_devices || DEFAULT_MAX_DEVICES);
    const { results: currentActivations } = await env.DB.prepare(
      "SELECT license_key, device_id FROM activations WHERE license_key = ?"
    )
      .bind(key)
      .all<ActivationRow>();

    const alreadyOnDevice = currentActivations.some(
      (a) => a.device_id.toLowerCase() === deviceId
    );

    let devicesUsed = currentActivations.length;
    if (alreadyOnDevice) {
      await env.DB.prepare(
        "UPDATE activations SET last_seen_at = ?, device_name = COALESCE(?, device_name) WHERE license_key = ? AND device_id = ?"
      )
        .bind(now, deviceName, key, deviceId)
        .run();
    } else {
      if (devicesUsed >= maxDevices) {
        return jsonResponse(
          {
            ok: false,
            code: "device_limit_reached",
            message: `All ${maxDevices} device slots are in use. Deactivate an old PC first.`,
            devicesUsed,
            maxDevices,
          },
          409
        );
      }

      // Atomically claim a device slot so concurrent requests cannot exceed max_devices.
      // Old bindings for this deviceId on other keys are only removed after claiming succeeds.
      const insertRes = await env.DB.prepare(
        `INSERT INTO activations (license_key, device_id, device_name, activated_at, last_seen_at)
         SELECT ?, ?, ?, ?, ?
         WHERE (SELECT COUNT(*) FROM activations WHERE license_key = ?) < ?`
      )
        .bind(key, deviceId, deviceName, now, now, key, maxDevices)
        .run();

      if ((insertRes.meta?.changes ?? 0) === 0) {
        const countRow = await env.DB.prepare(
          "SELECT COUNT(*) AS cnt FROM activations WHERE license_key = ?"
        )
          .bind(key)
          .first<{ cnt: number }>();
        const latestUsed = Number(countRow?.cnt ?? devicesUsed);
        return jsonResponse(
          {
            ok: false,
            code: "device_limit_reached",
            message: `All ${maxDevices} device slots are in use. Deactivate an old PC first.`,
            devicesUsed: latestUsed,
            maxDevices,
          },
          409
        );
      }

      // If this device was previously bound to another key, clean up the old binding now.
      await env.DB.prepare(
        "DELETE FROM activations WHERE device_id = ? AND license_key != ?"
      )
        .bind(deviceId, key)
        .run();

      const updatedCountRow = await env.DB.prepare(
        "SELECT COUNT(*) AS cnt FROM activations WHERE license_key = ?"
      )
        .bind(key)
        .first<{ cnt: number }>();
      devicesUsed = Number(updatedCountRow?.cnt ?? devicesUsed + 1);
    }

    const maskedKey = maskLicenseKey(key);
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
      state: "active",
      token,
      maskedKey,
      devicesUsed,
      maxDevices,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
