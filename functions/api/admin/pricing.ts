import {
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  readJsonBody,
  verifyAdminRequest,
} from "../../_lib/proCrypto";
import {
  computeEffectivePricing,
  DiscountType,
  ensureKofiPricingColumns,
  extractKofiItemCode,
  isValidKofiUrl,
  KOFI_CHECKOUT_ENABLED,
  loadEffectivePricing,
  ProPricingRow,
  resolveKofiEnvDefaults,
  resolveMidtransConfig,
  roundUsd,
} from "../../_lib/midtrans";

export const onRequestOptions = () => handleOptions();

interface OrderStatsRow {
  midtrans_paid_count: number | null;
  midtrans_revenue_idr: number | null;
  midtrans_pending_count: number | null;
  kofi_paid_count: number | null;
  kofi_revenue_usd_cents: number | null;
}

async function loadStatsResetAt(env: PagesContext["env"]): Promise<number | null> {
  try {
    const row = await env.DB.prepare(
      "SELECT stats_reset_at FROM pro_pricing WHERE id = 'default'"
    ).first<{ stats_reset_at: number | null }>();
    const ts = Number(row?.stats_reset_at ?? 0);
    return Number.isFinite(ts) && ts > 0 ? Math.round(ts) : null;
  } catch {
    // Column stats_reset_at may not exist yet before first reset/migration.
    return null;
  }
}

async function loadOrderStats(env: PagesContext["env"]): Promise<{
  paidCount: number;
  paidRevenueIdr: number;
  pendingCount: number;
  midtransPaidCount: number;
  midtransRevenueIdr: number;
  midtransPendingCount: number;
  kofiPaidCount: number;
  kofiRevenueUsdCents: number;
  statsResetAt: number | null;
}> {
  const statsResetAt = await loadStatsResetAt(env);

  try {
    const stats = statsResetAt
      ? await env.DB.prepare(
          `SELECT
            SUM(CASE WHEN status = 'paid' AND COALESCE(provider, 'midtrans') != 'kofi' AND COALESCE(paid_at, created_at) > ? THEN 1 ELSE 0 END) AS midtrans_paid_count,
            SUM(CASE WHEN status = 'paid' AND COALESCE(provider, 'midtrans') != 'kofi' AND UPPER(COALESCE(currency, 'IDR')) = 'IDR' AND COALESCE(paid_at, created_at) > ? THEN amount_idr ELSE 0 END) AS midtrans_revenue_idr,
            SUM(CASE WHEN status = 'pending' AND COALESCE(provider, 'midtrans') != 'kofi' AND created_at > ? THEN 1 ELSE 0 END) AS midtrans_pending_count,
            SUM(CASE WHEN status = 'paid' AND provider = 'kofi' AND COALESCE(paid_at, created_at) > ? THEN 1 ELSE 0 END) AS kofi_paid_count,
            SUM(CASE WHEN status = 'paid' AND provider = 'kofi' AND UPPER(COALESCE(currency, 'USD')) = 'USD' AND COALESCE(paid_at, created_at) > ? THEN amount_idr ELSE 0 END) AS kofi_revenue_usd_cents
           FROM orders`
        )
          .bind(statsResetAt, statsResetAt, statsResetAt, statsResetAt, statsResetAt)
          .first<OrderStatsRow>()
      : await env.DB.prepare(
          `SELECT
            SUM(CASE WHEN status = 'paid' AND COALESCE(provider, 'midtrans') != 'kofi' THEN 1 ELSE 0 END) AS midtrans_paid_count,
            SUM(CASE WHEN status = 'paid' AND COALESCE(provider, 'midtrans') != 'kofi' AND UPPER(COALESCE(currency, 'IDR')) = 'IDR' THEN amount_idr ELSE 0 END) AS midtrans_revenue_idr,
            SUM(CASE WHEN status = 'pending' AND COALESCE(provider, 'midtrans') != 'kofi' THEN 1 ELSE 0 END) AS midtrans_pending_count,
            SUM(CASE WHEN status = 'paid' AND provider = 'kofi' THEN 1 ELSE 0 END) AS kofi_paid_count,
            SUM(CASE WHEN status = 'paid' AND provider = 'kofi' AND UPPER(COALESCE(currency, 'USD')) = 'USD' THEN amount_idr ELSE 0 END) AS kofi_revenue_usd_cents
           FROM orders`
        ).first<OrderStatsRow>();

    const midtransPaidCount = Number(stats?.midtrans_paid_count ?? 0) || 0;
    const midtransRevenueIdr = Number(stats?.midtrans_revenue_idr ?? 0) || 0;
    const midtransPendingCount = Number(stats?.midtrans_pending_count ?? 0) || 0;
    const kofiPaidCount = Number(stats?.kofi_paid_count ?? 0) || 0;
    const kofiRevenueUsdCents = Number(stats?.kofi_revenue_usd_cents ?? 0) || 0;

    return {
      paidCount: midtransPaidCount + kofiPaidCount,
      paidRevenueIdr: midtransRevenueIdr,
      pendingCount: midtransPendingCount,
      midtransPaidCount,
      midtransRevenueIdr,
      midtransPendingCount,
      kofiPaidCount,
      kofiRevenueUsdCents,
      statsResetAt,
    };
  } catch {
    return {
      paidCount: 0,
      paidRevenueIdr: 0,
      pendingCount: 0,
      midtransPaidCount: 0,
      midtransRevenueIdr: 0,
      midtransPendingCount: 0,
      kofiPaidCount: 0,
      kofiRevenueUsdCents: 0,
      statsResetAt,
    };
  }
}

/**
 * GET /api/admin/pricing
 * Returns full Pro pricing & promo configuration (Midtrans IDR + Ko-fi USD) plus order stats.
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
    const cfg = resolveMidtransConfig(env);
    const pricing = await loadEffectivePricing(env);
    const stats = await loadOrderStats(env);

    return jsonResponse({
      ok: true,
      pricing,
      midtrans: {
        configured: cfg.configured,
        isSandbox: cfg.isSandbox,
        emailConfigured: cfg.emailConfigured,
      },
      kofi: {
        enabled: KOFI_CHECKOUT_ENABLED,
        configured: Boolean((env.KOFI_VERIFICATION_TOKEN ?? "").trim()),
        webhookUrl: `${cfg.siteUrl}/api/kofi-webhook`,
      },
      stats,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};

/**
 * POST /api/admin/pricing
 * Updates Wizzly Pro Midtrans (IDR) and Ko-fi (USD + checkout/discount links) settings in D1.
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
    basePriceIdr?: unknown;
    promoEnabled?: unknown;
    discountType?: unknown;
    promoPriceIdr?: unknown;
    discountPercent?: unknown;
    promoLabel?: unknown;
    promoStartsAt?: unknown;
    promoEndsAt?: unknown;
    // Ko-fi fields
    kofiUrl?: unknown;
    kofiItemCode?: unknown;
    kofiBasePriceUsd?: unknown;
    kofiPromoEnabled?: unknown;
    kofiPromoUrl?: unknown;
    kofiPromoPriceUsd?: unknown;
    kofiPromoLabel?: unknown;
    kofiPromoStartsAt?: unknown;
    kofiPromoEndsAt?: unknown;
  }>(request);

  if (!body) {
    return jsonResponse(
      { ok: false, code: "invalid_json", message: "Invalid JSON body." },
      400
    );
  }

  const action = typeof body.action === "string" ? body.action.trim().toLowerCase() : "";
  if (action === "reset_stats" || action === "restore_stats") {
    try {
      await ensureKofiPricingColumns(env);
      const now = nowUnixSecs();
      const nextResetAt = action === "reset_stats" ? now : null;

      await env.DB.prepare(
        "INSERT OR IGNORE INTO pro_pricing (id, updated_at) VALUES ('default', ?)"
      )
        .bind(now)
        .run();

      await env.DB.prepare(
        "UPDATE pro_pricing SET stats_reset_at = ? WHERE id = 'default'"
      )
        .bind(nextResetAt)
        .run();

      const cfg = resolveMidtransConfig(env);
      const pricing = await loadEffectivePricing(env);
      const stats = await loadOrderStats(env);

      return jsonResponse({
        ok: true,
        action,
        pricing,
        midtrans: {
          configured: cfg.configured,
          isSandbox: cfg.isSandbox,
          emailConfigured: cfg.emailConfigured,
        },
        kofi: {
          enabled: KOFI_CHECKOUT_ENABLED,
          configured: Boolean((env.KOFI_VERIFICATION_TOKEN ?? "").trim()),
          webhookUrl: `${cfg.siteUrl}/api/kofi-webhook`,
        },
        stats,
      });
    } catch (err) {
      return internalErrorResponse(err);
    }
  }

  const basePriceIdr = Math.round(Number(body.basePriceIdr));
  if (!Number.isFinite(basePriceIdr) || basePriceIdr < 1000 || basePriceIdr > 10_000_000) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_base_price",
        message: "Harga normal IDR harus antara Rp 1.000 sampai Rp 10.000.000.",
      },
      400
    );
  }

  const promoEnabled = Boolean(body.promoEnabled);
  const discountType: DiscountType =
    body.discountType === "percent" ? "percent" : "fixed_price";

  let promoPriceIdr: number | null = null;
  if (body.promoPriceIdr !== null && body.promoPriceIdr !== undefined && body.promoPriceIdr !== "") {
    const parsed = Math.round(Number(body.promoPriceIdr));
    if (!Number.isFinite(parsed) || parsed < 1000 || parsed > 10_000_000) {
      return jsonResponse(
        {
          ok: false,
          code: "invalid_promo_price",
          message: "Harga promo IDR harus minimal Rp 1.000.",
        },
        400
      );
    }
    promoPriceIdr = parsed;
  }

  let discountPercent: number | null = null;
  if (
    body.discountPercent !== null &&
    body.discountPercent !== undefined &&
    body.discountPercent !== ""
  ) {
    const parsed = Math.round(Number(body.discountPercent));
    if (!Number.isFinite(parsed) || parsed < 1 || parsed > 90) {
      return jsonResponse(
        {
          ok: false,
          code: "invalid_discount_percent",
          message: "Persentase diskon harus antara 1% sampai 90%.",
        },
        400
      );
    }
    discountPercent = parsed;
  }

  if (promoEnabled && discountType === "fixed_price") {
    if (promoPriceIdr === null || promoPriceIdr >= basePriceIdr) {
      return jsonResponse(
        {
          ok: false,
          code: "invalid_promo_price",
          message: "Harga promo IDR harus lebih rendah dari harga normal.",
        },
        400
      );
    }
  }

  if (promoEnabled && discountType === "percent") {
    if (discountPercent === null || discountPercent < 1 || discountPercent > 90) {
      return jsonResponse(
        {
          ok: false,
          code: "invalid_discount_percent",
          message: "Masukkan persentase diskon antara 1% sampai 90%.",
        },
        400
      );
    }
  }

  const promoLabel =
    typeof body.promoLabel === "string" && body.promoLabel.trim().length > 0
      ? body.promoLabel.trim().slice(0, 48)
      : null;

  const parseTimestamp = (raw: unknown): number | null => {
    if (raw === null || raw === undefined || raw === "") return null;
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n) || n <= 0) return null;
    return n;
  };

  const promoStartsAt = parseTimestamp(body.promoStartsAt);
  const promoEndsAt = parseTimestamp(body.promoEndsAt);
  if (promoStartsAt && promoEndsAt && promoEndsAt <= promoStartsAt) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_schedule",
        message: "Waktu berakhir promo Midtrans harus setelah waktu mulai.",
      },
      400
    );
  }

  // Validate Ko-fi fields (preserving existing values if caller only sent IDR fields)
  const existing = await loadEffectivePricing(env);
  const kofiDefaults = resolveKofiEnvDefaults(env);

  const rawKofiUrl =
    typeof body.kofiUrl === "string" ? body.kofiUrl.trim() : existing.kofiUrl;
  if (!rawKofiUrl || !isValidKofiUrl(rawKofiUrl)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_kofi_url",
        message: "Link produk utama Ko-fi harus URL https://ko-fi.com/... yang valid.",
      },
      400
    );
  }

  const extractedMainCode = extractKofiItemCode(rawKofiUrl);
  const rawItemCode =
    typeof body.kofiItemCode === "string" && body.kofiItemCode.trim().length > 0
      ? body.kofiItemCode.trim().toLowerCase()
      : extractedMainCode ?? existing.kofiItemCode;

  if (!/^[a-z0-9_-]{4,40}$/i.test(rawItemCode)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_kofi_item_code",
        message:
          "Item Code Ko-fi tidak valid. Gunakan link produk ko-fi.com/s/<kode> atau isi kode item (mis. 06637f73c1).",
      },
      400
    );
  }

  const kofiBasePriceUsd =
    body.kofiBasePriceUsd !== undefined && body.kofiBasePriceUsd !== null && body.kofiBasePriceUsd !== ""
      ? roundUsd(Number(body.kofiBasePriceUsd))
      : existing.kofiBasePriceUsd;

  if (!Number.isFinite(kofiBasePriceUsd) || kofiBasePriceUsd < 0.5 || kofiBasePriceUsd > 500) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_kofi_price",
        message: "Harga normal Ko-fi harus antara $0.50 sampai $500.00 USD.",
      },
      400
    );
  }

  const kofiPromoEnabled =
    body.kofiPromoEnabled !== undefined
      ? Boolean(body.kofiPromoEnabled)
      : existing.kofiPromoEnabled;

  let kofiPromoUrl: string | null = existing.kofiPromoUrl;
  if (body.kofiPromoUrl !== undefined) {
    const trimmed = typeof body.kofiPromoUrl === "string" ? body.kofiPromoUrl.trim() : "";
    if (!trimmed) {
      kofiPromoUrl = null;
    } else if (!isValidKofiUrl(trimmed)) {
      return jsonResponse(
        {
          ok: false,
          code: "invalid_kofi_promo_url",
          message: "Link diskon Ko-fi harus URL https://ko-fi.com/... yang valid.",
        },
        400
      );
    } else {
      kofiPromoUrl = trimmed;
    }
  }

  let kofiPromoPriceUsd: number | null = existing.kofiPromoPriceUsd;
  if (body.kofiPromoPriceUsd !== undefined) {
    if (body.kofiPromoPriceUsd === null || body.kofiPromoPriceUsd === "") {
      kofiPromoPriceUsd = null;
    } else {
      const parsedUsd = roundUsd(Number(body.kofiPromoPriceUsd));
      if (!Number.isFinite(parsedUsd) || parsedUsd < 0.5 || parsedUsd > 500) {
        return jsonResponse(
          {
            ok: false,
            code: "invalid_kofi_promo_price",
            message: "Harga promo Ko-fi harus antara $0.50 sampai $500.00 USD.",
          },
          400
        );
      }
      kofiPromoPriceUsd = parsedUsd;
    }
  }

  if (kofiPromoEnabled && kofiPromoPriceUsd !== null && kofiPromoPriceUsd >= kofiBasePriceUsd) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_kofi_promo_price",
        message: "Harga promo Ko-fi harus lebih rendah dari harga normal USD.",
      },
      400
    );
  }

  const kofiPromoLabel =
    body.kofiPromoLabel !== undefined
      ? typeof body.kofiPromoLabel === "string" && body.kofiPromoLabel.trim().length > 0
        ? body.kofiPromoLabel.trim().slice(0, 48)
        : null
      : existing.kofiPromoLabel;

  const kofiPromoStartsAt =
    body.kofiPromoStartsAt !== undefined
      ? parseTimestamp(body.kofiPromoStartsAt)
      : existing.kofiPromoStartsAt;
  const kofiPromoEndsAt =
    body.kofiPromoEndsAt !== undefined
      ? parseTimestamp(body.kofiPromoEndsAt)
      : existing.kofiPromoEndsAt;

  if (kofiPromoStartsAt && kofiPromoEndsAt && kofiPromoEndsAt <= kofiPromoStartsAt) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_kofi_schedule",
        message: "Waktu berakhir promo Ko-fi harus setelah waktu mulai.",
      },
      400
    );
  }

  // Keep up to 3 previous item codes so in-flight checkouts stay valid if product URL changes.
  const prevCodes = Array.from(
    new Set(
      [
        ...(existing.kofiItemCode !== rawItemCode ? [existing.kofiItemCode] : []),
        ...existing.kofiPreviousItemCodes,
      ]
        .map((c) => c.trim().toLowerCase())
        .filter((c) => c && c !== rawItemCode)
    )
  ).slice(0, 3);
  const prevCodesStr = prevCodes.length > 0 ? prevCodes.join(",") : null;

  const now = nowUnixSecs();

  try {
    await ensureKofiPricingColumns(env);

    await env.DB.prepare(
      `INSERT INTO pro_pricing (
        id, base_price_idr, promo_enabled, discount_type, promo_price_idr,
        discount_percent, promo_label, promo_starts_at, promo_ends_at,
        kofi_url, kofi_item_code, kofi_base_price_usd,
        kofi_promo_enabled, kofi_promo_url, kofi_promo_price_usd,
        kofi_promo_label, kofi_promo_starts_at, kofi_promo_ends_at,
        kofi_previous_item_codes, updated_at
      ) VALUES ('default', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        base_price_idr = excluded.base_price_idr,
        promo_enabled = excluded.promo_enabled,
        discount_type = excluded.discount_type,
        promo_price_idr = excluded.promo_price_idr,
        discount_percent = excluded.discount_percent,
        promo_label = excluded.promo_label,
        promo_starts_at = excluded.promo_starts_at,
        promo_ends_at = excluded.promo_ends_at,
        kofi_url = excluded.kofi_url,
        kofi_item_code = excluded.kofi_item_code,
        kofi_base_price_usd = excluded.kofi_base_price_usd,
        kofi_promo_enabled = excluded.kofi_promo_enabled,
        kofi_promo_url = excluded.kofi_promo_url,
        kofi_promo_price_usd = excluded.kofi_promo_price_usd,
        kofi_promo_label = excluded.kofi_promo_label,
        kofi_promo_starts_at = excluded.kofi_promo_starts_at,
        kofi_promo_ends_at = excluded.kofi_promo_ends_at,
        kofi_previous_item_codes = excluded.kofi_previous_item_codes,
        updated_at = excluded.updated_at`
    )
      .bind(
        basePriceIdr,
        promoEnabled ? 1 : 0,
        discountType,
        promoPriceIdr,
        discountPercent,
        promoLabel,
        promoStartsAt,
        promoEndsAt,
        rawKofiUrl,
        rawItemCode,
        kofiBasePriceUsd,
        kofiPromoEnabled ? 1 : 0,
        kofiPromoUrl,
        kofiPromoPriceUsd,
        kofiPromoLabel,
        kofiPromoStartsAt,
        kofiPromoEndsAt,
        prevCodesStr,
        now
      )
      .run();

    const savedRow: ProPricingRow = {
      id: "default",
      base_price_idr: basePriceIdr,
      promo_enabled: promoEnabled ? 1 : 0,
      discount_type: discountType,
      promo_price_idr: promoPriceIdr,
      discount_percent: discountPercent,
      promo_label: promoLabel,
      promo_starts_at: promoStartsAt,
      promo_ends_at: promoEndsAt,
      kofi_url: rawKofiUrl,
      kofi_item_code: rawItemCode,
      kofi_base_price_usd: kofiBasePriceUsd,
      kofi_promo_enabled: kofiPromoEnabled ? 1 : 0,
      kofi_promo_url: kofiPromoUrl,
      kofi_promo_price_usd: kofiPromoPriceUsd,
      kofi_promo_label: kofiPromoLabel,
      kofi_promo_starts_at: kofiPromoStartsAt,
      kofi_promo_ends_at: kofiPromoEndsAt,
      kofi_previous_item_codes: prevCodesStr,
      updated_at: now,
    };

    const pricing = computeEffectivePricing(savedRow, now, kofiDefaults);
    const stats = await loadOrderStats(env);
    const cfg = resolveMidtransConfig(env);

    return jsonResponse({
      ok: true,
      pricing,
      midtrans: {
        configured: cfg.configured,
        isSandbox: cfg.isSandbox,
        emailConfigured: cfg.emailConfigured,
      },
      kofi: {
        enabled: KOFI_CHECKOUT_ENABLED,
        configured: Boolean((env.KOFI_VERIFICATION_TOKEN ?? "").trim()),
        webhookUrl: `${cfg.siteUrl}/api/kofi-webhook`,
      },
      stats,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
