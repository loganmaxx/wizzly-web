import {
  constantTimeEqual,
  DEFAULT_MAX_DEVICES,
  generateLicenseKey,
  handleOptions,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
} from "../../_lib/proCrypto";

export const onRequestOptions = () => handleOptions();

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!env.DB || !env.WIZZLY_ADMIN_SECRET) {
    return jsonResponse(
      { ok: false, code: "admin_not_configured", message: "Admin secret is not configured" },
      503
    );
  }

  const auth = request.headers.get("Authorization") ?? "";
  const prefix = "Bearer ";
  const provided = auth.startsWith(prefix) ? auth.slice(prefix.length).trim() : "";
  if (!provided || !constantTimeEqual(provided, env.WIZZLY_ADMIN_SECRET.trim())) {
    return jsonResponse({ ok: false, code: "unauthorized", message: "Unauthorized" }, 401);
  }

  const body = (await readJsonBody<{
    count?: unknown;
    tag?: unknown;
    maxDevices?: unknown;
    email?: unknown;
    note?: unknown;
    orderId?: unknown;
  }>(request)) ?? {};

  const count = Math.min(50, Math.max(1, Number(body.count ?? 1) || 1));
  const maxDevices = Math.min(
    10,
    Math.max(1, Number(body.maxDevices ?? DEFAULT_MAX_DEVICES) || DEFAULT_MAX_DEVICES)
  );
  const tag = typeof body.tag === "string" ? body.tag : undefined;
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 120) || null : null;
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 200) || null : null;
  const orderId =
    typeof body.orderId === "string" ? body.orderId.trim().slice(0, 80) || null : null;
  const now = nowUnixSecs();

  const keys: string[] = [];
  for (let i = 0; i < count; i++) {
    let inserted = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      const key = generateLicenseKey(tag);
      try {
        await env.DB.prepare(
          "INSERT INTO licenses (license_key, status, max_devices, email, order_id, note, created_at) VALUES (?, 'active', ?, ?, ?, ?, ?)"
        )
          .bind(key, maxDevices, email, orderId, note, now)
          .run();
        keys.push(key);
        inserted = true;
        break;
      } catch {
        // Retry on rare key collision
      }
    }
    if (!inserted) {
      return jsonResponse(
        { ok: false, code: "generation_failed", message: "Failed to generate unique key" },
        500
      );
    }
  }

  return jsonResponse({
    ok: true,
    count: keys.length,
    maxDevices,
    keys,
  });
};
