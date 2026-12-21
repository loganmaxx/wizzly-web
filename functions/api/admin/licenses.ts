import {
  DEFAULT_MAX_DEVICES,
  generateLicenseKey,
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  isValidLicenseKey,
  jsonResponse,
  normalizeLicenseKey,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
  verifyAdminRequest,
} from "../../_lib/proCrypto";

export const onRequestOptions = () => handleOptions();

interface LicenseListRow {
  license_key: string;
  status: string;
  max_devices: number;
  email: string | null;
  order_id: string | null;
  note: string | null;
  created_at: number;
}

interface ActivationListRow {
  license_key: string;
  device_id: string;
  device_name: string | null;
  activated_at: number;
  last_seen_at: number;
}

interface LicenseSummaryRow {
  total_count: number | null;
  active_count: number | null;
  revoked_count: number | null;
}

interface CountRow {
  cnt: number | null;
}

/**
 * GET /api/admin/licenses
 * Lists Wizzly Pro licenses along with active PC bindings & summary metrics.
 * Query params: ?q=<search>&status=all|active|revoked
 */
export const onRequestGet = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "db_not_configured", message: "D1 binding DB is not configured." },
      503
    );
  }

  const authorized = await verifyAdminRequest(request, env);
  if (!authorized) {
    return jsonResponse({ ok: false, code: "unauthorized", message: "Unauthorized" }, 401);
  }

  try {
    const url = new URL(request.url);
    const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
    const statusFilter = (url.searchParams.get("status") ?? "all").trim().toLowerCase();

    const whereParts: string[] = [];
    const bindings: unknown[] = [];

    if (statusFilter === "active" || statusFilter === "revoked") {
      whereParts.push("status = ?");
      bindings.push(statusFilter);
    }

    if (q) {
      whereParts.push(
        "(LOWER(license_key) LIKE ? OR LOWER(COALESCE(email, '')) LIKE ? OR LOWER(COALESCE(order_id, '')) LIKE ? OR LOWER(COALESCE(note, '')) LIKE ?)"
      );
      const pattern = `%${q}%`;
      bindings.push(pattern, pattern, pattern, pattern);
    }

    const whereSql = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";
    const listQuery = `SELECT license_key, status, max_devices, email, order_id, note, created_at
       FROM licenses
       ${whereSql}
       ORDER BY created_at DESC
       LIMIT 150`;

    const [{ results: licenseRows }, { results: activationRows }, summaryRow, actCountRow] =
      await Promise.all([
        env.DB.prepare(listQuery)
          .bind(...bindings)
          .all<LicenseListRow>(),
        env.DB.prepare(
          "SELECT license_key, device_id, device_name, activated_at, last_seen_at FROM activations ORDER BY last_seen_at DESC"
        ).all<ActivationListRow>(),
        env.DB.prepare(
          `SELECT
            COUNT(*) AS total_count,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_count,
            SUM(CASE WHEN status = 'revoked' THEN 1 ELSE 0 END) AS revoked_count
           FROM licenses`
        ).first<LicenseSummaryRow>(),
        env.DB.prepare("SELECT COUNT(*) AS cnt FROM activations").first<CountRow>(),
      ]);

    const actByKey = new Map<
      string,
      Array<{
        deviceId: string;
        deviceName: string | null;
        activatedAt: number;
        lastSeenAt: number;
      }>
    >();

    for (const row of activationRows) {
      const list = actByKey.get(row.license_key) ?? [];
      list.push({
        deviceId: row.device_id,
        deviceName: row.device_name,
        activatedAt: Number(row.activated_at) || 0,
        lastSeenAt: Number(row.last_seen_at) || 0,
      });
      actByKey.set(row.license_key, list);
    }

    const licenses = licenseRows.map((row) => {
      const devices = actByKey.get(row.license_key) ?? [];
      return {
        licenseKey: row.license_key,
        status: row.status,
        maxDevices: Math.max(1, Number(row.max_devices) || DEFAULT_MAX_DEVICES),
        devicesUsed: devices.length,
        devices,
        email: row.email,
        orderId: row.order_id,
        note: row.note,
        createdAt: Number(row.created_at) || 0,
      };
    });

    return jsonResponse({
      ok: true,
      summary: {
        total: Number(summaryRow?.total_count ?? 0) || 0,
        active: Number(summaryRow?.active_count ?? 0) || 0,
        revoked: Number(summaryRow?.revoked_count ?? 0) || 0,
        totalDevices: Number(actCountRow?.cnt ?? 0) || 0,
      },
      licenses,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};

/**
 * POST /api/admin/licenses
 * Admin operations on licenses:
 *  - action: "create"        -> generate 1..20 new keys
 *  - action: "revoke"        -> terminate license (status = 'revoked' + clear all PC bindings)
 *  - action: "restore"       -> re-activate a revoked license (status = 'active')
 *  - action: "reset_devices" -> unlink all PCs (or a single deviceId) from a license
 *  - action: "delete"        -> permanently remove license & its activations from D1
 */
export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!hasValidDb(env)) {
    return jsonResponse(
      { ok: false, code: "db_not_configured", message: "D1 binding DB is not configured." },
      503
    );
  }

  const authorized = await verifyAdminRequest(request, env);
  if (!authorized) {
    return jsonResponse({ ok: false, code: "unauthorized", message: "Unauthorized" }, 401);
  }

  const body = await readJsonBody<{
    action?: unknown;
    licenseKey?: unknown;
    deviceId?: unknown;
    count?: unknown;
    tag?: unknown;
    maxDevices?: unknown;
    email?: unknown;
    note?: unknown;
  }>(request);

  const action = typeof body?.action === "string" ? body.action.trim().toLowerCase() : "";
  if (!action) {
    return jsonResponse(
      { ok: false, code: "missing_action", message: "Missing admin license action." },
      400
    );
  }

  try {
    if (action === "create") {
      const count = Math.min(20, Math.max(1, Number(body?.count ?? 1) || 1));
      const maxDevices = Math.min(
        10,
        Math.max(1, Number(body?.maxDevices ?? DEFAULT_MAX_DEVICES) || DEFAULT_MAX_DEVICES)
      );
      const tag = typeof body?.tag === "string" ? body.tag : undefined;
      const email =
        typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 120) || null : null;
      const note =
        typeof body?.note === "string" ? body.note.trim().slice(0, 200) || null : "Admin Manual Key";
      const now = nowUnixSecs();

      const keys: string[] = [];
      for (let i = 0; i < count; i++) {
        let inserted = false;
        let lastErr: unknown = null;
        for (let attempt = 0; attempt < 5; attempt++) {
          const key = generateLicenseKey(tag);
          try {
            await env.DB.prepare(
              "INSERT INTO licenses (license_key, status, max_devices, email, order_id, note, created_at) VALUES (?, 'active', ?, ?, NULL, ?, ?)"
            )
              .bind(key, maxDevices, email, note, now)
              .run();
            keys.push(key);
            inserted = true;
            break;
          } catch (err) {
            lastErr = err;
          }
        }
        if (!inserted) {
          return internalErrorResponse(lastErr ?? new Error("Failed to generate unique license key"));
        }
      }

      return jsonResponse({
        ok: true,
        action: "create",
        count: keys.length,
        keys,
      });
    }

    const licenseKey = normalizeLicenseKey(body?.licenseKey);
    if (!isValidLicenseKey(licenseKey)) {
      return jsonResponse(
        { ok: false, code: "invalid_key", message: "Format license key tidak valid." },
        400
      );
    }

    const existing = await env.DB.prepare(
      "SELECT license_key, status FROM licenses WHERE license_key = ?"
    )
      .bind(licenseKey)
      .first<{ license_key: string; status: string }>();

    if (!existing) {
      return jsonResponse(
        { ok: false, code: "key_not_found", message: "License key tidak ditemukan di database." },
        404
      );
    }

    if (action === "revoke") {
      await env.DB.prepare("UPDATE licenses SET status = 'revoked' WHERE license_key = ?")
        .bind(licenseKey)
        .run();
      await env.DB.prepare("DELETE FROM activations WHERE license_key = ?")
        .bind(licenseKey)
        .run();

      return jsonResponse({
        ok: true,
        action: "revoke",
        licenseKey,
        status: "revoked",
      });
    }

    if (action === "restore") {
      await env.DB.prepare("UPDATE licenses SET status = 'active' WHERE license_key = ?")
        .bind(licenseKey)
        .run();

      return jsonResponse({
        ok: true,
        action: "restore",
        licenseKey,
        status: "active",
      });
    }

    if (action === "reset_devices") {
      const targetDevice =
        typeof body?.deviceId === "string" ? body.deviceId.trim().toLowerCase() : "";
      if (targetDevice) {
        await env.DB.prepare(
          "DELETE FROM activations WHERE license_key = ? AND LOWER(device_id) = ?"
        )
          .bind(licenseKey, targetDevice)
          .run();
      } else {
        await env.DB.prepare("DELETE FROM activations WHERE license_key = ?")
          .bind(licenseKey)
          .run();
      }

      return jsonResponse({
        ok: true,
        action: "reset_devices",
        licenseKey,
        deviceId: targetDevice || null,
      });
    }

    if (action === "delete") {
      // Unlink any referencing order row first (safe even if orders table isn't migrated yet)
      try {
        await env.DB.prepare("UPDATE orders SET license_key = NULL WHERE license_key = ?")
          .bind(licenseKey)
          .run();
      } catch {
        // Ignore if orders table is absent
      }
      try {
        await env.DB.prepare("DELETE FROM deactivation_logs WHERE license_key = ?")
          .bind(licenseKey)
          .run();
      } catch {
        // Ignore if deactivation_logs table is absent
      }
      await env.DB.prepare("DELETE FROM activations WHERE license_key = ?")
        .bind(licenseKey)
        .run();
      await env.DB.prepare("DELETE FROM licenses WHERE license_key = ?")
        .bind(licenseKey)
        .run();

      return jsonResponse({
        ok: true,
        action: "delete",
        licenseKey,
      });
    }

    return jsonResponse(
      { ok: false, code: "unsupported_action", message: `Unknown action: ${action}` },
      400
    );
  } catch (err) {
    return internalErrorResponse(err);
  }
};
