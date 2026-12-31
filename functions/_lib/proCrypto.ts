// Shared Ed25519 token signer & D1 helpers for Wizzly Pro Cloudflare Pages Functions.
// Token format matches Rust verifier (`src-tauri/src/pro/token.rs`) byte-for-byte:
//   wzp1.<base64url_nopad(json_payload)>.<base64url_nopad(ed25519_sig_64bytes)>

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface ProApiEnv {
  DB: D1Database;
  /** 32-byte Ed25519 private seed encoded as base64url (no-pad) or standard base64 */
  WIZZLY_PRO_PRIVATE_KEY_B64: string;
  /** Admin bearer token for POST /api/admin/create-key */
  WIZZLY_ADMIN_SECRET?: string;
  /** Midtrans Server Key (Sandbox: SB-Mid-server-..., Production: Mid-server-...) */
  MIDTRANS_SERVER_KEY?: string;
  /** Midtrans Client Key (Sandbox: SB-Mid-client-..., Production: Mid-client-...) */
  MIDTRANS_CLIENT_KEY?: string;
  /** Set to "true" to use Midtrans Production API (ignored if server key starts with SB-Mid-) */
  MIDTRANS_IS_PRODUCTION?: string;
  /** Override Wizzly Pro IDR checkout price (default: 39000) */
  PRO_PRICE_IDR?: string;
  /** Public website base URL used in Snap callbacks (default: https://wizzly.web.id) */
  PRO_SITE_URL?: string;
  /** Optional Resend API key for automatic license delivery emails */
  RESEND_API_KEY?: string;
  /** Optional Resend sender header, e.g. "Wizzly Pro <license@wizzly.web.id>" */
  RESEND_FROM_EMAIL?: string;
  /** Secret Verification Token from Ko-fi Dashboard -> Webhooks -> Advanced */
  KOFI_VERIFICATION_TOKEN?: string;
  /** Ko-fi Shop direct_link_code for Wizzly Pro (default: 06637f73c1) */
  KOFI_PRO_ITEM_CODE?: string;
  /** Public Ko-fi Shop URL for Wizzly Pro (default: https://ko-fi.com/s/06637f73c1) */
  KOFI_PRO_URL?: string;
  /** Minimum USD amount accepted for Ko-fi Wizzly Pro Shop Order (default: 3.99) */
  KOFI_PRO_MIN_USD?: string;
  /** Optional Supabase overrides for verifying /admin JWTs against public.wizzly_admins */
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
}

export interface PagesContext {
  request: Request;
  env: ProApiEnv;
}

export type TokenKind = "trial" | "license";

export interface EntitlementClaims {
  v: 1;
  kind: TokenKind;
  deviceId: string;
  issuedAt: number;
  expiresAt?: number | null;
  refreshAfter?: number | null;
  maskedKey?: string | null;
  devicesUsed?: number | null;
  maxDevices: number;
}

export const TOKEN_PREFIX = "wzp1";
export const TRIAL_DURATION_SECS = 7 * 24 * 60 * 60;
export const LICENSE_REFRESH_INTERVAL_SECS = 14 * 24 * 60 * 60;
export const DEFAULT_MAX_DEVICES = 2;

// RFC 8410 PKCS#8 Ed25519 private key prefix (16 bytes) + 32-byte raw seed = 48 bytes
const ED25519_PKCS8_PREFIX = new Uint8Array([
  0x30, 0x2e, 0x02, 0x01, 0x00, 0x30, 0x05, 0x06,
  0x03, 0x2b, 0x65, 0x70, 0x04, 0x22, 0x04, 0x20,
]);

export function nowUnixSecs(): number {
  return Math.floor(Date.now() / 1000);
}

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function base64DecodeFlexible(input: string): Uint8Array {
  const clean = input.trim().replace(/-/g, "+").replace(/_/g, "/");
  const pad = clean.length % 4 === 0 ? "" : "=".repeat(4 - (clean.length % 4));
  const binary = atob(clean + pad);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export async function signEntitlementToken(
  claims: EntitlementClaims,
  privateKeySeedB64: string
): Promise<string> {
  const seed = base64DecodeFlexible(privateKeySeedB64);
  if (seed.length !== 32) {
    throw new Error("WIZZLY_PRO_PRIVATE_KEY_B64 must decode to exactly 32 bytes");
  }

  const pkcs8 = new Uint8Array(ED25519_PKCS8_PREFIX.length + seed.length);
  pkcs8.set(ED25519_PKCS8_PREFIX, 0);
  pkcs8.set(seed, ED25519_PKCS8_PREFIX.length);

  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    pkcs8,
    { name: "Ed25519" },
    false,
    ["sign"]
  );

  const payloadJson = JSON.stringify(claims);
  const payloadB64 = base64UrlEncode(new TextEncoder().encode(payloadJson));
  const signingInput = `${TOKEN_PREFIX}.${payloadB64}`;
  const sigBuf = await crypto.subtle.sign(
    "Ed25519",
    cryptoKey,
    new TextEncoder().encode(signingInput)
  );
  const sigB64 = base64UrlEncode(new Uint8Array(sigBuf));
  return `${signingInput}.${sigB64}`;
}

export function isValidDeviceId(raw: unknown): raw is string {
  return (
    typeof raw === "string" &&
    /^wzd_[a-f0-9]{16,64}$/i.test(raw.trim())
  );
}

export function normalizeLicenseKey(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const clean = raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
  if (clean.length !== 16) return raw.trim().toUpperCase();
  return `${clean.slice(0, 4)}-${clean.slice(4, 8)}-${clean.slice(8, 12)}-${clean.slice(12, 16)}`;
}

export function isValidLicenseKey(key: string): boolean {
  return /^WIZZ-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key);
}

export function maskLicenseKey(key: string): string {
  const clean = key.trim().toUpperCase();
  const tail = clean.slice(-4);
  return `WIZZ-••••-••••-${tail}`;
}

const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Excludes 0, O, 1, I

function randomChunk(len: number): string {
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < len; i++) {
    out += KEY_ALPHABET[buf[i] % KEY_ALPHABET.length];
  }
  return out;
}

export function generateLicenseKey(tag?: string): string {
  const cleanTag = (tag ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 4);
  const seg2 = cleanTag.length === 4 ? cleanTag : randomChunk(4);
  return `WIZZ-${seg2}-${randomChunk(4)}-${randomChunk(4)}`;
}

export async function hashIpOptional(req: Request): Promise<string | null> {
  const ip =
    req.headers.get("CF-Connecting-IP") ||
    req.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "";
  if (!ip) return null;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`wizzly-ip:${ip}`)
  );
  return base64UrlEncode(new Uint8Array(digest)).slice(0, 22);
}

export function constantTimeEqual(a: string, b: string): boolean {
  const ab = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  const maxLen = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
    },
  });
}

export function handleOptions(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function hasValidDb(env: Partial<ProApiEnv>): boolean {
  return Boolean(env.DB && typeof env.DB.prepare === "function");
}

export function internalErrorResponse(err: unknown): Response {
  const detail = err instanceof Error ? err.message : String(err);
  const isMissingTable = /no such table/i.test(detail);
  console.error("[wizzly-api]", detail);
  return jsonResponse(
    {
      ok: false,
      code: isMissingTable ? "db_schema_missing" : "internal_error",
      message: isMissingTable
        ? "Database is temporarily unavailable. Please try again later."
        : "An unexpected server error occurred. Please try again later.",
    },
    500
  );
}

export async function readJsonBody<T = Record<string, unknown>>(
  req: Request
): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}

const DEFAULT_SUPABASE_URL = "https://bimhoedwfukbsovesolt.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_dNytcduRosYOqohjKTFigg_kRiuP--L";

/**
 * Verifies admin authorization via either:
 *  1) Static Bearer token matching `WIZZLY_ADMIN_SECRET` (for CLI/scripts), OR
 *  2) Logged-in Supabase Admin JWT verified against Supabase Auth + `public.wizzly_admins`
 *     (for seamless `/admin` dashboard integration without pasting secrets in the browser).
 */
export async function verifyAdminRequest(
  request: Request,
  env: Partial<ProApiEnv>
): Promise<boolean> {
  const auth = request.headers.get("Authorization") ?? "";
  const prefix = "Bearer ";
  const provided = auth.startsWith(prefix) ? auth.slice(prefix.length).trim() : "";
  if (!provided) return false;

  if (env.WIZZLY_ADMIN_SECRET && constantTimeEqual(provided, env.WIZZLY_ADMIN_SECRET.trim())) {
    return true;
  }

  // Fallback: verify Supabase user JWT and check membership in public.wizzly_admins
  const supabaseUrl = (env.SUPABASE_URL ?? DEFAULT_SUPABASE_URL).trim().replace(/\/+$/, "");
  const supabaseKey = (env.SUPABASE_PUBLISHABLE_KEY ?? DEFAULT_SUPABASE_PUBLISHABLE_KEY).trim();
  if (!supabaseUrl || !supabaseKey) return false;

  try {
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${provided}`,
        apikey: supabaseKey,
      },
    });
    if (!userRes.ok) return false;
    const userData = (await userRes.json().catch(() => null)) as { id?: string } | null;
    const userId = typeof userData?.id === "string" ? userData.id.trim() : "";
    if (!userId) return false;

    const adminRes = await fetch(
      `${supabaseUrl}/rest/v1/wizzly_admins?user_id=eq.${encodeURIComponent(userId)}&select=user_id&limit=1`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${provided}`,
          apikey: supabaseKey,
          Accept: "application/json",
        },
      }
    );
    if (!adminRes.ok) return false;
    const rows = (await adminRes.json().catch(() => null)) as Array<{ user_id?: string }> | null;
    return Array.isArray(rows) && rows.some((r) => r.user_id === userId);
  } catch {
    return false;
  }
}
