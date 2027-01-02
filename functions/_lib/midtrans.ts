// Shared Midtrans Snap / Core API, SHA-512 webhook verification, race-safe
// D1 order fulfillment, and optional Resend email delivery for Wizzly Pro.

import {
  base64UrlEncode,
  constantTimeEqual,
  DEFAULT_MAX_DEVICES,
  generateLicenseKey,
  nowUnixSecs,
  ProApiEnv,
} from "./proCrypto";

export const DEFAULT_PRO_PRICE_IDR = 39_000;
export const DEFAULT_BASE_PRICE_IDR = 49_000;
/** Flip to `true` (and `KOFI_CHECKOUT_ENABLED` in `src/lib/paymentChannels.ts`) to re-enable Ko-fi checkout & webhook. */
export const KOFI_CHECKOUT_ENABLED = false;
export const DEFAULT_KOFI_PRO_ITEM_CODE = "06637f73c1";
export const DEFAULT_KOFI_PRO_URL = "https://ko-fi.com/s/06637f73c1";
export const DEFAULT_KOFI_PRO_MIN_USD = 3.99;
export const KOFI_PROMO_GRACE_SECS = 30 * 60; // 30-min post-expiry grace for in-flight Ko-fi payments
export const DEFAULT_SITE_URL = "https://wizzly.web.id";
export const DEFAULT_RESEND_FROM = "Wizzly Pro <license@wizzly.web.id>";

export type OrderStatus = "pending" | "paid" | "failed" | "expired" | "refunded";
export type DiscountType = "fixed_price" | "percent";

export interface ProPricingRow {
  id: string;
  base_price_idr: number;
  promo_enabled: number;
  discount_type: string;
  promo_price_idr: number | null;
  discount_percent: number | null;
  promo_label: string | null;
  promo_starts_at: number | null;
  promo_ends_at: number | null;
  kofi_url?: string | null;
  kofi_item_code?: string | null;
  kofi_base_price_usd?: number | null;
  kofi_promo_enabled?: number | null;
  kofi_promo_url?: string | null;
  kofi_promo_price_usd?: number | null;
  kofi_promo_label?: string | null;
  kofi_promo_starts_at?: number | null;
  kofi_promo_ends_at?: number | null;
  kofi_previous_item_codes?: string | null;
  stats_reset_at?: number | null;
  updated_at: number;
}

export interface ResolvedPricing {
  basePriceIdr: number;
  finalPriceIdr: number;
  promoEnabled: boolean;
  promoActive: boolean;
  discountType: DiscountType;
  promoPriceIdr: number | null;
  discountPercent: number | null;
  effectiveDiscountPercent: number;
  savingsIdr: number;
  promoLabel: string | null;
  promoStartsAt: number | null;
  promoEndsAt: number | null;
  // Ko-fi (Global USD)
  kofiUrl: string;
  kofiItemCode: string;
  kofiPreviousItemCodes: string[];
  kofiBasePriceUsd: number;
  kofiPromoEnabled: boolean;
  kofiPromoActive: boolean;
  kofiPromoUrl: string | null;
  kofiPromoPriceUsd: number | null;
  kofiPromoLabel: string | null;
  kofiPromoStartsAt: number | null;
  kofiPromoEndsAt: number | null;
  kofiActiveUrl: string;
  kofiFinalPriceUsd: number;
  kofiWebhookMinUsd: number;
  kofiEffectiveDiscountPercent: number;
  kofiSavingsUsd: number;
  updatedAt: number | null;
  source: "d1" | "env_fallback";
}

export interface OrderRow {
  order_id: string;
  provider: string;
  email: string;
  customer_name: string | null;
  amount_idr: number;
  currency: string;
  status: OrderStatus;
  payment_type: string | null;
  transaction_id: string | null;
  fraud_status: string | null;
  snap_token: string | null;
  redirect_url: string | null;
  license_key: string | null;
  access_token_hash: string;
  email_sent_at: number | null;
  email_error: string | null;
  ip_hash: string | null;
  created_at: number;
  updated_at: number;
  paid_at: number | null;
}

export interface MidtransConfig {
  configured: boolean;
  serverKey: string;
  clientKey: string;
  isProduction: boolean;
  isSandbox: boolean;
  snapApiUrl: string;
  coreApiBaseUrl: string;
  snapJsUrl: string;
  amountIdr: number;
  siteUrl: string;
  emailConfigured: boolean;
}

export interface MidtransTransactionPayload {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  fraud_status?: string;
  payment_type?: string;
  transaction_id?: string;
}

export function resolveMidtransConfig(env: Partial<ProApiEnv>): MidtransConfig {
  const serverKey = (env.MIDTRANS_SERVER_KEY ?? "").trim();
  const clientKey = (env.MIDTRANS_CLIENT_KEY ?? "").trim();

  // Fail-safe: Sandbox keys always begin with "SB-Mid-". Even if MIDTRANS_IS_PRODUCTION
  // is left "true", never send a Sandbox key to Midtrans Production endpoints.
  const explicitProd = (env.MIDTRANS_IS_PRODUCTION ?? "").trim().toLowerCase() === "true";
  const keyLooksSandbox = serverKey.startsWith("SB-Mid-") || clientKey.startsWith("SB-Mid-");
  const isProduction = explicitProd && !keyLooksSandbox;
  const isSandbox = !isProduction;

  const rawPrice = Number((env.PRO_PRICE_IDR ?? "").trim());
  const amountIdr =
    Number.isFinite(rawPrice) && rawPrice >= 1000 && rawPrice <= 10_000_000
      ? Math.round(rawPrice)
      : DEFAULT_PRO_PRICE_IDR;

  const siteUrl =
    (env.PRO_SITE_URL ?? DEFAULT_SITE_URL).trim().replace(/\/+$/, "") || DEFAULT_SITE_URL;

  return {
    configured: Boolean(serverKey),
    serverKey,
    clientKey,
    isProduction,
    isSandbox,
    snapApiUrl: isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions",
    coreApiBaseUrl: isProduction
      ? "https://api.midtrans.com"
      : "https://api.sandbox.midtrans.com",
    snapJsUrl: isProduction
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js",
    amountIdr,
    siteUrl,
    emailConfigured: Boolean((env.RESEND_API_KEY ?? "").trim()),
  };
}

export function isValidKofiUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host === "ko-fi.com" || host === "www.ko-fi.com";
  } catch {
    return false;
  }
}

export function extractKofiItemCode(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    const host = parsed.hostname.toLowerCase();
    if (host !== "ko-fi.com" && host !== "www.ko-fi.com") return null;
    const m = parsed.pathname.match(/^\/s\/([a-zA-Z0-9_-]{4,40})(?:\/|$)/i);
    return m ? m[1].toLowerCase() : null;
  } catch {
    return null;
  }
}

export function extractKofiDiscountCode(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    const host = parsed.hostname.toLowerCase();
    if (host !== "ko-fi.com" && host !== "www.ko-fi.com") return null;
    const m = parsed.pathname.match(/^\/[^/]+\/link\/([a-zA-Z0-9_-]{2,64})(?:\/|$)/i);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

export function roundUsd(value: number): number {
  return Math.round(value * 100) / 100;
}

function parsePreviousItemCodes(raw?: string | null): string[] {
  if (!raw || typeof raw !== "string") return [];
  return Array.from(
    new Set(
      raw
        .split(",")
        .map((c) => c.trim().toLowerCase())
        .filter((c) => /^[a-z0-9_-]{4,40}$/i.test(c))
    )
  ).slice(0, 5);
}

export function resolveKofiEnvDefaults(env: Partial<ProApiEnv>) {
  const kofiUrl =
    (env.KOFI_PRO_URL ?? DEFAULT_KOFI_PRO_URL).trim() || DEFAULT_KOFI_PRO_URL;
  const kofiItemCode =
    (env.KOFI_PRO_ITEM_CODE ?? extractKofiItemCode(kofiUrl) ?? DEFAULT_KOFI_PRO_ITEM_CODE)
      .trim()
      .toLowerCase() || DEFAULT_KOFI_PRO_ITEM_CODE;
  const rawUsd = Number((env.KOFI_PRO_MIN_USD ?? "").trim());
  const kofiBasePriceUsd =
    Number.isFinite(rawUsd) && rawUsd >= 0.5 && rawUsd <= 500
      ? roundUsd(rawUsd)
      : DEFAULT_KOFI_PRO_MIN_USD;
  return { kofiUrl, kofiItemCode, kofiBasePriceUsd };
}

const KOFI_PRICING_ALTER_COLUMNS: Array<[string, string]> = [
  ["kofi_url", "TEXT DEFAULT 'https://ko-fi.com/s/06637f73c1'"],
  ["kofi_item_code", "TEXT DEFAULT '06637f73c1'"],
  ["kofi_base_price_usd", "REAL DEFAULT 3.99"],
  ["kofi_promo_enabled", "INTEGER NOT NULL DEFAULT 0"],
  ["kofi_promo_url", "TEXT"],
  ["kofi_promo_price_usd", "REAL"],
  ["kofi_promo_label", "TEXT"],
  ["kofi_promo_starts_at", "INTEGER"],
  ["kofi_promo_ends_at", "INTEGER"],
  ["kofi_previous_item_codes", "TEXT"],
  ["stats_reset_at", "INTEGER"],
];

export async function ensureKofiPricingColumns(env: Partial<ProApiEnv>): Promise<void> {
  if (!env.DB || typeof env.DB.prepare !== "function") return;
  try {
    const info = await env.DB.prepare("PRAGMA table_info(pro_pricing)").all<{ name: string }>();
    const existing = new Set((info.results ?? []).map((c) => c.name));
    for (const [col, def] of KOFI_PRICING_ALTER_COLUMNS) {
      if (!existing.has(col)) {
        await env.DB.prepare(`ALTER TABLE pro_pricing ADD COLUMN ${col} ${def}`).run();
      }
    }
  } catch {
    // Ignore if table doesn't exist yet or column already added concurrently.
  }
}

export function computeEffectivePricing(
  row: ProPricingRow,
  nowSecs = nowUnixSecs(),
  envDefaults?: { kofiUrl: string; kofiItemCode: string; kofiBasePriceUsd: number }
): ResolvedPricing {
  const basePriceIdr = Math.max(1000, Math.round(Number(row.base_price_idr) || DEFAULT_BASE_PRICE_IDR));
  const promoEnabled = Number(row.promo_enabled) === 1;
  const discountType: DiscountType =
    row.discount_type === "percent" ? "percent" : "fixed_price";
  const promoPriceIdr =
    row.promo_price_idr !== null && row.promo_price_idr !== undefined
      ? Math.round(Number(row.promo_price_idr))
      : null;
  const discountPercent =
    row.discount_percent !== null && row.discount_percent !== undefined
      ? Math.round(Number(row.discount_percent))
      : null;
  const promoLabel =
    typeof row.promo_label === "string" && row.promo_label.trim().length > 0
      ? row.promo_label.trim().slice(0, 48)
      : null;
  const promoStartsAt =
    row.promo_starts_at && Number(row.promo_starts_at) > 0 ? Math.round(Number(row.promo_starts_at)) : null;
  const promoEndsAt =
    row.promo_ends_at && Number(row.promo_ends_at) > 0 ? Math.round(Number(row.promo_ends_at)) : null;

  const withinWindow =
    (!promoStartsAt || nowSecs >= promoStartsAt) && (!promoEndsAt || nowSecs < promoEndsAt);

  let finalPriceIdr = basePriceIdr;
  if (promoEnabled && withinWindow) {
    if (discountType === "percent" && discountPercent !== null && discountPercent >= 1 && discountPercent <= 90) {
      finalPriceIdr = Math.max(1000, Math.round((basePriceIdr * (100 - discountPercent)) / 100));
    } else if (
      discountType === "fixed_price" &&
      promoPriceIdr !== null &&
      promoPriceIdr >= 1000 &&
      promoPriceIdr < basePriceIdr
    ) {
      finalPriceIdr = promoPriceIdr;
    }
  }

  const savingsIdr = Math.max(0, basePriceIdr - finalPriceIdr);
  const promoActive = savingsIdr > 0;
  const effectiveDiscountPercent = promoActive
    ? Math.max(1, Math.round((savingsIdr / basePriceIdr) * 100))
    : 0;

  // Ko-fi (Global USD) pricing & scheduled discount link
  const fallbackKofiUrl = envDefaults?.kofiUrl ?? DEFAULT_KOFI_PRO_URL;
  const fallbackKofiCode = envDefaults?.kofiItemCode ?? DEFAULT_KOFI_PRO_ITEM_CODE;
  const fallbackKofiUsd = envDefaults?.kofiBasePriceUsd ?? DEFAULT_KOFI_PRO_MIN_USD;

  const kofiUrl =
    typeof row.kofi_url === "string" && isValidKofiUrl(row.kofi_url)
      ? row.kofi_url.trim()
      : fallbackKofiUrl;
  const extractedFromMain = extractKofiItemCode(kofiUrl);
  const kofiItemCode =
    (typeof row.kofi_item_code === "string" && /^[a-z0-9_-]{4,40}$/i.test(row.kofi_item_code.trim())
      ? row.kofi_item_code.trim().toLowerCase()
      : null) ??
    extractedFromMain ??
    fallbackKofiCode;
  const kofiPreviousItemCodes = parsePreviousItemCodes(row.kofi_previous_item_codes).filter(
    (c) => c !== kofiItemCode
  );

  const rawKofiBase = Number(row.kofi_base_price_usd);
  const kofiBasePriceUsd =
    Number.isFinite(rawKofiBase) && rawKofiBase >= 0.5 && rawKofiBase <= 500
      ? roundUsd(rawKofiBase)
      : fallbackKofiUsd;

  const kofiPromoEnabled = Number(row.kofi_promo_enabled) === 1;
  const kofiPromoUrl =
    typeof row.kofi_promo_url === "string" && isValidKofiUrl(row.kofi_promo_url)
      ? row.kofi_promo_url.trim()
      : null;
  const rawKofiPromoUsd =
    row.kofi_promo_price_usd !== null && row.kofi_promo_price_usd !== undefined
      ? Number(row.kofi_promo_price_usd)
      : NaN;
  const kofiPromoPriceUsd =
    Number.isFinite(rawKofiPromoUsd) && rawKofiPromoUsd >= 0.5 && rawKofiPromoUsd <= 500
      ? roundUsd(rawKofiPromoUsd)
      : null;
  const kofiPromoLabel =
    typeof row.kofi_promo_label === "string" && row.kofi_promo_label.trim().length > 0
      ? row.kofi_promo_label.trim().slice(0, 48)
      : null;
  const kofiPromoStartsAt =
    row.kofi_promo_starts_at && Number(row.kofi_promo_starts_at) > 0
      ? Math.round(Number(row.kofi_promo_starts_at))
      : null;
  const kofiPromoEndsAt =
    row.kofi_promo_ends_at && Number(row.kofi_promo_ends_at) > 0
      ? Math.round(Number(row.kofi_promo_ends_at))
      : null;

  const withinKofiWindow =
    (!kofiPromoStartsAt || nowSecs >= kofiPromoStartsAt) &&
    (!kofiPromoEndsAt || nowSecs < kofiPromoEndsAt);
  const withinKofiGraceWindow =
    (!kofiPromoStartsAt || nowSecs >= kofiPromoStartsAt) &&
    (!kofiPromoEndsAt || nowSecs < kofiPromoEndsAt + KOFI_PROMO_GRACE_SECS);

  const hasValidKofiDiscountPrice =
    kofiPromoPriceUsd !== null && kofiPromoPriceUsd >= 0.5 && kofiPromoPriceUsd < kofiBasePriceUsd;
  const kofiPromoActive =
    kofiPromoEnabled && withinKofiWindow && (hasValidKofiDiscountPrice || Boolean(kofiPromoUrl));

  const kofiFinalPriceUsd =
    kofiPromoActive && hasValidKofiDiscountPrice && kofiPromoPriceUsd !== null
      ? kofiPromoPriceUsd
      : kofiBasePriceUsd;

  // Webhook honors promo price during the promo window + 30-min post-expiry grace period
  // so buyers who checked out right before midnight still receive their license automatically.
  const kofiWebhookMinUsd =
    kofiPromoEnabled && withinKofiGraceWindow && hasValidKofiDiscountPrice && kofiPromoPriceUsd !== null
      ? Math.min(kofiFinalPriceUsd, kofiPromoPriceUsd)
      : kofiFinalPriceUsd;

  const kofiActiveUrl = kofiPromoActive && kofiPromoUrl ? kofiPromoUrl : kofiUrl;
  const kofiSavingsUsd = roundUsd(Math.max(0, kofiBasePriceUsd - kofiFinalPriceUsd));
  const kofiEffectiveDiscountPercent =
    kofiSavingsUsd > 0 && kofiBasePriceUsd > 0
      ? Math.max(1, Math.round((kofiSavingsUsd / kofiBasePriceUsd) * 100))
      : 0;

  return {
    basePriceIdr,
    finalPriceIdr,
    promoEnabled,
    promoActive,
    discountType,
    promoPriceIdr,
    discountPercent,
    effectiveDiscountPercent,
    savingsIdr,
    promoLabel,
    promoStartsAt,
    promoEndsAt,
    kofiUrl,
    kofiItemCode,
    kofiPreviousItemCodes,
    kofiBasePriceUsd,
    kofiPromoEnabled,
    kofiPromoActive,
    kofiPromoUrl,
    kofiPromoPriceUsd,
    kofiPromoLabel,
    kofiPromoStartsAt,
    kofiPromoEndsAt,
    kofiActiveUrl,
    kofiFinalPriceUsd,
    kofiWebhookMinUsd,
    kofiEffectiveDiscountPercent,
    kofiSavingsUsd,
    updatedAt: row.updated_at ? Math.round(Number(row.updated_at)) : null,
    source: "d1",
  };
}

export async function loadEffectivePricing(env: Partial<ProApiEnv>): Promise<ResolvedPricing> {
  const cfg = resolveMidtransConfig(env);
  const kofiDefaults = resolveKofiEnvDefaults(env);
  if (env.DB && typeof env.DB.prepare === "function") {
    try {
      const row = await env.DB.prepare("SELECT * FROM pro_pricing WHERE id = 'default'")
        .first<ProPricingRow>();
      if (row) {
        return computeEffectivePricing(row, nowUnixSecs(), kofiDefaults);
      }
    } catch {
      // Table not migrated yet — fall back smoothly to env PRO_PRICE_IDR / default.
    }
  }

  const fallbackPrice = cfg.amountIdr;
  return {
    basePriceIdr: fallbackPrice,
    finalPriceIdr: fallbackPrice,
    promoEnabled: false,
    promoActive: false,
    discountType: "fixed_price",
    promoPriceIdr: null,
    discountPercent: null,
    effectiveDiscountPercent: 0,
    savingsIdr: 0,
    promoLabel: null,
    promoStartsAt: null,
    promoEndsAt: null,
    kofiUrl: kofiDefaults.kofiUrl,
    kofiItemCode: kofiDefaults.kofiItemCode,
    kofiPreviousItemCodes: [],
    kofiBasePriceUsd: kofiDefaults.kofiBasePriceUsd,
    kofiPromoEnabled: false,
    kofiPromoActive: false,
    kofiPromoUrl: null,
    kofiPromoPriceUsd: null,
    kofiPromoLabel: null,
    kofiPromoStartsAt: null,
    kofiPromoEndsAt: null,
    kofiActiveUrl: kofiDefaults.kofiUrl,
    kofiFinalPriceUsd: kofiDefaults.kofiBasePriceUsd,
    kofiWebhookMinUsd: kofiDefaults.kofiBasePriceUsd,
    kofiEffectiveDiscountPercent: 0,
    kofiSavingsUsd: 0,
    updatedAt: null,
    source: "env_fallback",
  };
}

function bytesToHex(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return bytesToHex(new Uint8Array(digest));
}

export async function sha512Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(input));
  return bytesToHex(new Uint8Array(digest));
}

export async function verifyMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  serverKey: string;
  signatureKey: string;
}): Promise<boolean> {
  const provided = params.signatureKey.trim().toLowerCase();
  if (!/^[a-f0-9]{128}$/.test(provided)) {
    return false;
  }
  const expected = await sha512Hex(
    `${params.orderId}${params.statusCode}${params.grossAmount}${params.serverKey}`
  );
  return constantTimeEqual(expected, provided);
}

const ORDER_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomOrderSuffix(len: number): string {
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < len; i++) {
    out += ORDER_ALPHABET[buf[i] % ORDER_ALPHABET.length];
  }
  return out;
}

export function generateOrderId(): string {
  const d = new Date();
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `WIZZ-${yyyy}${mm}${dd}-${randomOrderSuffix(6)}`;
}

export function generateOrderToken(): string {
  const buf = new Uint8Array(32);
  crypto.getRandomValues(buf);
  return base64UrlEncode(buf);
}

export function isValidEmail(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (trimmed.length < 5 || trimmed.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function sanitizeCustomerName(raw: unknown, email: string): string {
  if (typeof raw === "string") {
    const clean = raw.trim().replace(/\s+/g, " ").slice(0, 80);
    if (clean.length > 0) return clean;
  }
  return email.split("@")[0].slice(0, 40) || "Wizzly User";
}

export function classifyMidtransStatus(
  transactionStatus?: string | null,
  fraudStatus?: string | null
): OrderStatus | null {
  const tx = (transactionStatus ?? "").trim().toLowerCase();
  const fraud = (fraudStatus ?? "").trim().toLowerCase();

  if (tx === "settlement") {
    return "paid";
  }
  if (tx === "capture") {
    if (!fraud || fraud === "accept") return "paid";
    if (fraud === "challenge") return "pending";
    return "failed";
  }
  if (tx === "pending") {
    return "pending";
  }
  if (tx === "expire") {
    return "expired";
  }
  if (tx === "cancel" || tx === "deny" || tx === "failure") {
    return "failed";
  }
  if (
    tx === "refund" ||
    tx === "partial_refund" ||
    tx === "chargeback" ||
    tx === "partial_chargeback"
  ) {
    return "refunded";
  }
  return null;
}

export function grossAmountMatchesOrder(
  grossAmount: string | number | undefined | null,
  expectedIdr: number
): boolean {
  if (grossAmount === undefined || grossAmount === null || grossAmount === "") {
    return false;
  }
  const parsed = Number(grossAmount);
  if (!Number.isFinite(parsed)) return false;
  return Math.abs(parsed - expectedIdr) < 1;
}

function midtransAuthHeader(serverKey: string): string {
  return `Basic ${btoa(`${serverKey}:`)}`;
}

export async function createMidtransSnapTransaction(
  cfg: MidtransConfig,
  params: {
    orderId: string;
    amountIdr: number;
    email: string;
    customerName: string;
    promoLabel?: string | null;
  }
): Promise<{ snapToken: string; redirectUrl: string }> {
  const finishUrl = `${cfg.siteUrl}/pro/?order_id=${encodeURIComponent(params.orderId)}`;
  // Midtrans Snap limits item_details[].name to 50 characters.
  const baseName = "Wizzly Pro Lifetime (2 PCs)";
  const itemName = params.promoLabel
    ? `${baseName} · ${params.promoLabel}`.slice(0, 50)
    : baseName;

  const payload = {
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.amountIdr,
    },
    item_details: [
      {
        id: "wizzly-pro-lifetime",
        price: params.amountIdr,
        quantity: 1,
        name: itemName,
      },
    ],
    customer_details: {
      first_name: params.customerName,
      email: params.email,
    },
    callbacks: {
      finish: finishUrl,
    },
    expiry: {
      unit: "minutes",
      duration: 60,
    },
  };

  const res = await fetch(cfg.snapApiUrl, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: midtransAuthHeader(cfg.serverKey),
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => null)) as
    | { token?: string; redirect_url?: string; error_messages?: string[] }
    | null;

  if (!res.ok || !data?.token || !data?.redirect_url) {
    const detail =
      data?.error_messages?.join("; ") || `Midtrans Snap returned HTTP ${res.status}`;
    throw new Error(detail);
  }

  return {
    snapToken: data.token,
    redirectUrl: data.redirect_url,
  };
}

export async function fetchMidtransTransactionStatus(
  cfg: MidtransConfig,
  orderId: string
): Promise<MidtransTransactionPayload | null> {
  const res = await fetch(
    `${cfg.coreApiBaseUrl}/v2/${encodeURIComponent(orderId)}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: midtransAuthHeader(cfg.serverKey),
      },
    }
  );

  if (res.status === 404) {
    return null;
  }

  const data = (await res.json().catch(() => null)) as MidtransTransactionPayload | null;
  if (!data || data.status_code === "404") {
    return null;
  }
  return data;
}

export async function generateAndInsertLicenseForOrder(
  env: ProApiEnv,
  order: OrderRow,
  paymentType: string | null,
  now: number,
  options?: { note?: string; maxDevices?: number }
): Promise<string> {
  const note =
    options?.note?.trim() ||
    (order.provider === "kofi"
      ? `Ko-fi Shop${paymentType ? ` (${paymentType})` : ""}`
      : `Midtrans Checkout${paymentType ? ` (${paymentType})` : ""}`);
  const maxDevices = Math.max(1, Math.min(10, options?.maxDevices ?? DEFAULT_MAX_DEVICES));
  let lastErr: unknown = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    const key = generateLicenseKey("PRO");
    try {
      await env.DB.prepare(
        "INSERT INTO licenses (license_key, status, max_devices, email, order_id, note, created_at) VALUES (?, 'active', ?, ?, ?, ?, ?)"
      )
        .bind(key, maxDevices, order.email, order.order_id, note, now)
        .run();
      return key;
    } catch (err) {
      lastErr = err;
      if (/no such table/i.test(err instanceof Error ? err.message : String(err))) {
        throw err;
      }
    }
  }
  throw lastErr ?? new Error("Failed to generate unique license key");
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function formatOrderAmount(amount: number, currency?: string | null): string {
  const cur = (currency ?? "IDR").trim().toUpperCase();
  if (cur === "USD") {
    return `$${(amount / 100).toFixed(2)} USD`;
  }
  if (cur !== "IDR") {
    return `${(amount / 100).toFixed(2)} ${cur}`;
  }
  return formatIdr(amount);
}

export async function sendLicenseEmailIfConfigured(
  env: ProApiEnv,
  order: OrderRow,
  options?: { forceResend?: boolean }
): Promise<{ sent: boolean; skipped?: boolean; cooldown?: boolean; error?: string }> {
  const apiKey = (env.RESEND_API_KEY ?? "").trim();
  if (!apiKey || !order.license_key) {
    return { sent: false, skipped: true };
  }

  const now = nowUnixSecs();
  const forceResend = Boolean(options?.forceResend);
  const resendCooldownSecs = 60;

  // Atomically claim the email send slot so concurrent webhooks never send duplicate emails.
  let claimChanges = 0;
  if (forceResend) {
    const res = await env.DB.prepare(
      "UPDATE orders SET email_sent_at = -1, updated_at = ? WHERE order_id = ? AND (email_sent_at IS NULL OR (email_sent_at > 0 AND email_sent_at <= ?))"
    )
      .bind(now, order.order_id, now - resendCooldownSecs)
      .run();
    claimChanges = res.meta?.changes ?? 0;
    if (claimChanges === 0) {
      return { sent: false, cooldown: true };
    }
  } else {
    const res = await env.DB.prepare(
      "UPDATE orders SET email_sent_at = -1, updated_at = ? WHERE order_id = ? AND email_sent_at IS NULL"
    )
      .bind(now, order.order_id)
      .run();
    claimChanges = res.meta?.changes ?? 0;
    if (claimChanges === 0) {
      return { sent: Boolean(order.email_sent_at && order.email_sent_at > 0), skipped: true };
    }
  }

  const from = (env.RESEND_FROM_EMAIL ?? DEFAULT_RESEND_FROM).trim() || DEFAULT_RESEND_FROM;
  const safeName = escapeHtml(order.customer_name || "there");
  const safeKey = escapeHtml(order.license_key);
  const safeOrderId = escapeHtml(order.order_id);
  const formattedAmount = formatOrderAmount(order.amount_idr, order.currency);
  const safeAmount = escapeHtml(formattedAmount);
  const siteUrl = (env.PRO_SITE_URL ?? DEFAULT_SITE_URL).trim().replace(/\/+$/, "");
  const isInternational = order.provider === "kofi" || (order.currency ?? "IDR").toUpperCase() !== "IDR";

  const subject = `Your Wizzly Pro License Key (${order.order_id})`;
  const introParagraph = isInternational
    ? `Your Wizzly Pro purchase (${safeAmount}) is confirmed! Here is your official lifetime license key for up to <strong>${DEFAULT_MAX_DEVICES} Windows PCs</strong>:`
    : `Pembayaran Wizzly Pro kamu berhasil dikonfirmasi (${safeAmount}). Berikut License Key resmi untuk mengaktifkan Wizzly Pro di hingga <strong>${DEFAULT_MAX_DEVICES} PC Windows</strong>:`;
  const stepsHtml = isInternational
    ? `
        <strong style="color:#ffffff;">How to Activate:</strong>
        <ol style="margin:8px 0 0 18px;padding:0;">
          <li>Open <strong>Wizzly</strong> on Windows.</li>
          <li>Go to <strong>Settings → Wizzly Pro</strong>.</li>
          <li>Paste the key above into <strong>Redeem License Key</strong> and click <strong>Redeem Key</strong>.</li>
        </ol>`
    : `
        <strong style="color:#ffffff;">Cara Aktivasi / How to Activate:</strong>
        <ol style="margin:8px 0 0 18px;padding:0;">
          <li>Buka aplikasi <strong>Wizzly</strong> di Windows.</li>
          <li>Masuk ke <strong>Settings → Wizzly Pro</strong>.</li>
          <li>Tempel kode di atas pada kolom <strong>Redeem License Key</strong> lalu klik <strong>Redeem Key</strong>.</li>
        </ol>`;
  const footerNoteHtml = isInternational
    ? `Order ID: <strong style="color:#cbd5e1;">${safeOrderId}</strong> · Quota: ${DEFAULT_MAX_DEVICES} Windows PCs (transferable via <em>Deactivate this PC</em>).<br/>Keep this email safe or recover your key anytime at <a href="${escapeHtml(siteUrl)}/pro/" style="color:#38bdf8;">${escapeHtml(siteUrl)}/pro/</a>.<br/><span style="color:#64748b;">Need help? View our <a href="${escapeHtml(siteUrl)}/terms/" style="color:#94a3b8;">Terms &amp; 7-Day Fair Refund Policy</a> and <a href="${escapeHtml(siteUrl)}/privacy/" style="color:#94a3b8;">Privacy Policy</a>.</span>`
    : `Order ID: <strong style="color:#cbd5e1;">${safeOrderId}</strong> · Kuota: ${DEFAULT_MAX_DEVICES} perangkat (bisa dipindah lewat tombol <em>Deactivate this PC</em>).<br/>Simpan email ini sebagai cadangan. Unduh versi terbaru kapan saja di <a href="${escapeHtml(siteUrl)}" style="color:#38bdf8;">${escapeHtml(siteUrl)}</a>.<br/><span style="color:#64748b;">Butuh bantuan? Lihat <a href="${escapeHtml(siteUrl)}/terms/" style="color:#94a3b8;">Syarat &amp; Kebijakan Refund 7 Hari</a> serta <a href="${escapeHtml(siteUrl)}/privacy/" style="color:#94a3b8;">Kebijakan Privasi</a>.</span>`;

  const html = `
<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#0b1220;color:#e6eefc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#111b2e;border:1px solid #223250;border-radius:18px;padding:28px;">
      <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;font-weight:700;">Wizzly Pro · Lifetime License</div>
      <h1 style="margin:10px 0 8px;font-size:22px;color:#ffffff;">Thank you, ${safeName}!</h1>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#b8c7e0;">
        ${introParagraph}
      </p>
      <div style="background:#0a1020;border:1px solid #2c4a7a;border-radius:14px;padding:18px;text-align:center;margin:18px 0;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#8aa4cc;margin-bottom:6px;">License Key</div>
        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:22px;font-weight:700;letter-spacing:0.08em;color:#38bdf8;">${safeKey}</div>
      </div>
      <div style="font-size:13px;line-height:1.65;color:#cbd5e1;margin:18px 0;">
        ${stepsHtml}
      </div>
      <hr style="border:none;border-top:1px solid #223250;margin:20px 0;" />
      <p style="margin:0;font-size:12px;color:#8aa4cc;line-height:1.5;">
        ${footerNoteHtml}
      </p>
    </div>
  </body>
</html>`.trim();

  const text = [
    `Wizzly Pro — Lifetime License`,
    ``,
    `Hi ${order.customer_name || "there"},`,
    `Your Wizzly Pro payment (${formattedAmount}) is confirmed!`,
    ``,
    `License Key: ${order.license_key}`,
    `Order ID:    ${order.order_id}`,
    `Quota:       Up to ${DEFAULT_MAX_DEVICES} Windows PCs (lifetime)`,
    ``,
    `How to activate:`,
    `1. Open Wizzly on Windows.`,
    `2. Go to Settings -> Wizzly Pro.`,
    `3. Paste your key into "Redeem License Key" and click Redeem Key.`,
    ``,
    `Recover key anytime: ${siteUrl}/pro/`,
    ``,
    `Terms & 7-Day Fair Refund Policy: ${siteUrl}/terms/`,
    `Privacy Policy: ${siteUrl}/privacy/`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [order.email],
        subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errText = (await res.text().catch(() => "")).slice(0, 240);
      const errMsg = `Resend HTTP ${res.status}: ${errText || "send failed"}`;
      await env.DB.prepare(
        "UPDATE orders SET email_sent_at = ?, email_error = ?, updated_at = ? WHERE order_id = ?"
      )
        .bind(order.email_sent_at && order.email_sent_at > 0 ? order.email_sent_at : null, errMsg, now, order.order_id)
        .run();
      return { sent: false, error: errMsg };
    }

    await env.DB.prepare(
      "UPDATE orders SET email_sent_at = ?, email_error = NULL, updated_at = ? WHERE order_id = ?"
    )
      .bind(now, now, order.order_id)
      .run();
    return { sent: true };
  } catch (err) {
    const errMsg = (err instanceof Error ? err.message : String(err)).slice(0, 240);
    await env.DB.prepare(
      "UPDATE orders SET email_sent_at = ?, email_error = ?, updated_at = ? WHERE order_id = ?"
    )
      .bind(order.email_sent_at && order.email_sent_at > 0 ? order.email_sent_at : null, errMsg, now, order.order_id)
      .run();
    return { sent: false, error: errMsg };
  }
}

export async function applyMidtransTransactionState(
  env: ProApiEnv,
  order: OrderRow,
  tx: MidtransTransactionPayload
): Promise<{ order: OrderRow; licenseNewlyCreated: boolean; emailSent: boolean }> {
  const nextStatus = classifyMidtransStatus(tx.transaction_status, tx.fraud_status);
  const now = nowUnixSecs();
  const paymentType = tx.payment_type?.trim() || order.payment_type || null;
  const transactionId = tx.transaction_id?.trim() || order.transaction_id || null;
  const fraudStatus = tx.fraud_status?.trim() || order.fraud_status || null;

  if (!nextStatus) {
    return {
      order,
      licenseNewlyCreated: false,
      emailSent: Boolean(order.email_sent_at && order.email_sent_at > 0),
    };
  }

  if (nextStatus === "paid") {
    // Do not un-revoke a refunded order.
    if (order.status === "refunded") {
      return {
        order,
        licenseNewlyCreated: false,
        emailSent: Boolean(order.email_sent_at && order.email_sent_at > 0),
      };
    }

    let licenseNewlyCreated = false;
    let finalOrder = order;

    if (!order.license_key) {
      // Check whether a license for this order_id already exists from a prior partial run.
      const existingLicense = await env.DB.prepare(
        "SELECT license_key FROM licenses WHERE order_id = ? LIMIT 1"
      )
        .bind(order.order_id)
        .first<{ license_key: string }>();

      let candidateKey: string;
      let insertedFreshKey = false;
      if (existingLicense?.license_key) {
        candidateKey = existingLicense.license_key;
      } else {
        candidateKey = await generateAndInsertLicenseForOrder(env, order, paymentType, now);
        insertedFreshKey = true;
      }

      const claim = await env.DB.prepare(
        `UPDATE orders
         SET status = 'paid',
             license_key = ?,
             payment_type = COALESCE(?, payment_type),
             transaction_id = COALESCE(?, transaction_id),
             fraud_status = COALESCE(?, fraud_status),
             paid_at = COALESCE(paid_at, ?),
             updated_at = ?
         WHERE order_id = ? AND license_key IS NULL`
      )
        .bind(
          candidateKey,
          paymentType,
          transactionId,
          fraudStatus,
          now,
          now,
          order.order_id
        )
        .run();

      if ((claim.meta?.changes ?? 0) === 1) {
        licenseNewlyCreated = insertedFreshKey;
      } else if (insertedFreshKey) {
        // Another concurrent request won the race; clean up our unattached orphan key.
        await env.DB.prepare("DELETE FROM licenses WHERE license_key = ?")
          .bind(candidateKey)
          .run();
      }

      const reloaded = await env.DB.prepare("SELECT * FROM orders WHERE order_id = ?")
        .bind(order.order_id)
        .first<OrderRow>();
      if (reloaded) {
        finalOrder = reloaded;
      }
    } else if (order.status !== "paid") {
      await env.DB.prepare(
        `UPDATE orders
         SET status = 'paid',
             payment_type = COALESCE(?, payment_type),
             transaction_id = COALESCE(?, transaction_id),
             fraud_status = COALESCE(?, fraud_status),
             paid_at = COALESCE(paid_at, ?),
             updated_at = ?
         WHERE order_id = ?`
      )
        .bind(paymentType, transactionId, fraudStatus, now, now, order.order_id)
        .run();
      finalOrder = {
        ...order,
        status: "paid",
        payment_type: paymentType,
        transaction_id: transactionId,
        fraud_status: fraudStatus,
        paid_at: order.paid_at ?? now,
        updated_at: now,
      };
    }

    const emailRes = await sendLicenseEmailIfConfigured(env, finalOrder);
    if (emailRes.sent) {
      finalOrder = { ...finalOrder, email_sent_at: now, email_error: null };
    }

    return {
      order: finalOrder,
      licenseNewlyCreated,
      emailSent: emailRes.sent || Boolean(finalOrder.email_sent_at && finalOrder.email_sent_at > 0),
    };
  }

  if (nextStatus === "refunded") {
    await env.DB.prepare(
      `UPDATE orders
       SET status = 'refunded',
           payment_type = COALESCE(?, payment_type),
           transaction_id = COALESCE(?, transaction_id),
           fraud_status = COALESCE(?, fraud_status),
           updated_at = ?
       WHERE order_id = ?`
    )
      .bind(paymentType, transactionId, fraudStatus, now, order.order_id)
      .run();

    if (order.license_key) {
      await env.DB.prepare("UPDATE licenses SET status = 'revoked' WHERE license_key = ?")
        .bind(order.license_key)
        .run();
    }

    return {
      order: {
        ...order,
        status: "refunded",
        payment_type: paymentType,
        transaction_id: transactionId,
        fraud_status: fraudStatus,
        updated_at: now,
      },
      licenseNewlyCreated: false,
      emailSent: Boolean(order.email_sent_at && order.email_sent_at > 0),
    };
  }

  // Never downgrade an already-paid or refunded order to pending/failed/expired.
  if (order.status === "paid" || order.status === "refunded") {
    return {
      order,
      licenseNewlyCreated: false,
      emailSent: Boolean(order.email_sent_at && order.email_sent_at > 0),
    };
  }

  await env.DB.prepare(
    `UPDATE orders
     SET status = ?,
         payment_type = COALESCE(?, payment_type),
         transaction_id = COALESCE(?, transaction_id),
         fraud_status = COALESCE(?, fraud_status),
         updated_at = ?
     WHERE order_id = ?`
  )
    .bind(nextStatus, paymentType, transactionId, fraudStatus, now, order.order_id)
    .run();

  return {
    order: {
      ...order,
      status: nextStatus,
      payment_type: paymentType,
      transaction_id: transactionId,
      fraud_status: fraudStatus,
      updated_at: now,
    },
    licenseNewlyCreated: false,
    emailSent: false,
  };
}
