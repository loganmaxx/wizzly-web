import type { ProApiEnv } from "../_lib/proCrypto";

interface MiddlewareContext {
  request: Request;
  env: ProApiEnv;
  next: () => Promise<Response>;
}

const RESTRICTED_PREFIXES = [
  "/api/admin/",
  "/api/checkout",
  "/api/license/recover",
];

const DEFAULT_ALLOWED_ORIGINS = [
  "https://wizzly.web.id",
  "https://www.wizzly.web.id",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

function isRestrictedPath(pathname: string): boolean {
  return RESTRICTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix)
  );
}

function getAllowedOrigins(env: Partial<ProApiEnv>): Set<string> {
  const allowed = new Set(DEFAULT_ALLOWED_ORIGINS);
  const siteUrl = (env.PRO_SITE_URL ?? "").trim().replace(/\/+$/, "");
  if (siteUrl) {
    try {
      allowed.add(new URL(siteUrl).origin);
    } catch {
      // Ignore malformed PRO_SITE_URL
    }
  }
  return allowed;
}

function applyCorsPolicy(
  headers: Headers,
  origin: string | null,
  allowed: Set<string>,
  requestUrl: string
): boolean {
  let isAllowed = false;
  if (origin) {
    try {
      const requestOrigin = new URL(requestUrl).origin;
      isAllowed = origin === requestOrigin || allowed.has(origin);
    } catch {
      isAllowed = allowed.has(origin);
    }
  }

  headers.append("Vary", "Origin");
  if (isAllowed && origin) {
    headers.set("Access-Control-Allow-Origin", origin);
  } else {
    headers.delete("Access-Control-Allow-Origin");
  }
  return isAllowed;
}

/**
 * Tightens CORS on web/admin API routes while leaving desktop app endpoints
 * and payment webhooks untouched.
 */
export const onRequest = async (context: MiddlewareContext): Promise<Response> => {
  const { request, env, next } = context;
  const pathname = new URL(request.url).pathname;

  if (!isRestrictedPath(pathname)) {
    return next();
  }

  const origin = request.headers.get("Origin");
  const allowed = getAllowedOrigins(env);

  if (request.method === "OPTIONS") {
    const headers = new Headers({
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    const isAllowed = applyCorsPolicy(headers, origin, allowed, request.url);
    if (origin && !isAllowed) {
      return new Response(null, { status: 403, headers });
    }
    return new Response(null, { status: 204, headers });
  }

  const response = await next();
  const headers = new Headers(response.headers);
  applyCorsPolicy(headers, origin, allowed, request.url);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
