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
  loadEffectivePricing,
  ProPricingRow,
  resolveMidtransConfig,
} from "../../_lib/midtrans";

export const onRequestOptions = () => handleOptions();

interface OrderStatsRow {
  paid_count: number | null;
  paid_revenue_idr: number | null;
  pending_count: number | null;
}

async function loadOrderStats(env: PagesContext["env"]): Promise<{
  paidCount: number;
  paidRevenueIdr: number;
  pendingCount: number;
}> {
  try {
    const stats = await env.DB.prepare(
      `SELECT
        SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_count,
        SUM(CASE WHEN status = 'paid' THEN amount_idr ELSE 0 END) AS paid_revenue_idr,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_count
       FROM orders`
    ).first<OrderStatsRow>();

    return {
      paidCount: Number(stats?.paid_count ?? 0) || 0,
      paidRevenueIdr: Number(stats?.paid_revenue_idr ?? 0) || 0,
      pendingCount: Number(stats?.pending_count ?? 0) || 0,
    };
  } catch {
    return { paidCount: 0, paidRevenueIdr: 0, pendingCount: 0 };
  }
}

/**
 * GET /api/admin/pricing
 * Returns full Pro pricing & promo configuration plus checkout order stats.
 * Authenticated via Supabase Admin JWT (`public.wizzly_admins`) or `WIZZLY_ADMIN_SECRET`.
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
      stats,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};

/**
 * POST /api/admin/pricing
 * Updates Wizzly Pro base price, promo toggle, discount mode (`fixed_price` or `percent`),
 * promo label, and optional promo schedule in D1 `pro_pricing`.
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
    basePriceIdr?: unknown;
    promoEnabled?: unknown;
    discountType?: unknown;
    promoPriceIdr?: unknown;
    discountPercent?: unknown;
    promoLabel?: unknown;
    promoStartsAt?: unknown;
    promoEndsAt?: unknown;
  }>(request);

  if (!body) {
    return jsonResponse(
      { ok: false, code: "invalid_json", message: "Invalid JSON body." },
      400
    );
  }

  const basePriceIdr = Math.round(Number(body.basePriceIdr));
  if (!Number.isFinite(basePriceIdr) || basePriceIdr < 1000 || basePriceIdr > 10_000_000) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_base_price",
        message: "Harga normal harus antara Rp 1.000 sampai Rp 10.000.000.",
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
          message: "Harga promo harus minimal Rp 1.000.",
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
          message: "Harga promo harus lebih rendah dari harga normal.",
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
        message: "Waktu berakhir promo harus setelah waktu mulai promo.",
      },
      400
    );
  }

  const now = nowUnixSecs();

  try {
    await env.DB.prepare(
      `INSERT INTO pro_pricing (
        id, base_price_idr, promo_enabled, discount_type, promo_price_idr,
        discount_percent, promo_label, promo_starts_at, promo_ends_at, updated_at
      ) VALUES ('default', ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        base_price_idr = excluded.base_price_idr,
        promo_enabled = excluded.promo_enabled,
        discount_type = excluded.discount_type,
        promo_price_idr = excluded.promo_price_idr,
        discount_percent = excluded.discount_percent,
        promo_label = excluded.promo_label,
        promo_starts_at = excluded.promo_starts_at,
        promo_ends_at = excluded.promo_ends_at,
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
      updated_at: now,
    };

    const pricing = computeEffectivePricing(savedRow, now);
    const stats = await loadOrderStats(env);

    return jsonResponse({
      ok: true,
      pricing,
      stats,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
