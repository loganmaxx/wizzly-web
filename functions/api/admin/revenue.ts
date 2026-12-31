import {
  handleOptions,
  hasValidDb,
  internalErrorResponse,
  jsonResponse,
  nowUnixSecs,
  PagesContext,
  verifyAdminRequest,
} from "../../_lib/proCrypto";

export const onRequestOptions = () => handleOptions();

interface OrderRow {
  order_id: string;
  provider: string | null;
  email: string;
  customer_name: string | null;
  amount_idr: number;
  currency: string | null;
  status: string;
  payment_type: string | null;
  license_key: string | null;
  created_at: number;
  updated_at: number;
  paid_at: number | null;
}

type RevenueRange = "all" | "today" | "7d" | "30d" | "month" | "since_reset";

const WIB_OFFSET_SECS = 7 * 60 * 60;

function toWibDayKey(unixSecs: number): string {
  const d = new Date((unixSecs + WIB_OFFSET_SECS) * 1000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getWibDayStartUnix(unixSecs: number): number {
  const shifted = unixSecs + WIB_OFFSET_SECS;
  const dayStartShifted = Math.floor(shifted / 86400) * 86400;
  return dayStartShifted - WIB_OFFSET_SECS;
}

function getWibMonthStartUnix(unixSecs: number): number {
  const d = new Date((unixSecs + WIB_OFFSET_SECS) * 1000);
  const monthStartUtcMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 0, 0, 0);
  return Math.floor(monthStartUtcMs / 1000) - WIB_OFFSET_SECS;
}

function isKofiOrder(row: OrderRow): boolean {
  return (row.provider ?? "").toLowerCase() === "kofi";
}

function isUsdOrder(row: OrderRow): boolean {
  return isKofiOrder(row) || (row.currency ?? "").toUpperCase() === "USD";
}

function getOrderEffectiveTs(row: OrderRow): number {
  if (row.status === "paid" && row.paid_at && Number(row.paid_at) > 0) {
    return Number(row.paid_at);
  }
  return Number(row.created_at) || 0;
}

function normalizePaymentLabel(row: OrderRow): string {
  if (isKofiOrder(row)) return "Ko-fi (USD)";
  const raw = (row.payment_type ?? "").trim().toLowerCase();
  if (!raw) return "Midtrans (Lainnya)";
  const labels: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay",
    shopeepay: "ShopeePay",
    bank_transfer: "Transfer Bank (VA)",
    echannel: "Mandiri Bill",
    cstore: "Gerai Retail",
    credit_card: "Kartu Kredit",
    akulaku: "Akulaku",
    kredivo: "Kredivo",
    kofi_shop: "Ko-fi Shop",
    kofi_donation: "Ko-fi Donation",
  };
  if (labels[raw]) return labels[raw];
  return raw
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function computeSummary(rows: OrderRow[]) {
  let totalOrders = 0;
  let paidOrders = 0;
  let pendingOrders = 0;
  let failedOrders = 0;
  let expiredOrders = 0;
  let refundedOrders = 0;

  let midtransPaidCount = 0;
  let midtransRevenueIdr = 0;
  let midtransPendingCount = 0;
  let midtransRefundedIdr = 0;

  let kofiPaidCount = 0;
  let kofiRevenueUsdCents = 0;
  let kofiPendingCount = 0;
  let kofiRefundedUsdCents = 0;

  for (const row of rows) {
    totalOrders += 1;
    const status = (row.status ?? "").toLowerCase();
    const amount = Math.max(0, Number(row.amount_idr) || 0);
    const kofi = isKofiOrder(row);
    const usd = isUsdOrder(row);

    if (status === "paid") {
      paidOrders += 1;
      if (kofi) {
        kofiPaidCount += 1;
        if (usd) kofiRevenueUsdCents += amount;
      } else {
        midtransPaidCount += 1;
        if (!usd) midtransRevenueIdr += amount;
      }
    } else if (status === "pending") {
      pendingOrders += 1;
      if (kofi) kofiPendingCount += 1;
      else midtransPendingCount += 1;
    } else if (status === "failed") {
      failedOrders += 1;
    } else if (status === "expired") {
      expiredOrders += 1;
    } else if (status === "refunded") {
      refundedOrders += 1;
      if (kofi && usd) kofiRefundedUsdCents += amount;
      else if (!usd) midtransRefundedIdr += amount;
    }
  }

  const avgOrderIdr =
    midtransPaidCount > 0 ? Math.round(midtransRevenueIdr / midtransPaidCount) : 0;
  const avgOrderUsdCents =
    kofiPaidCount > 0 ? Math.round(kofiRevenueUsdCents / kofiPaidCount) : 0;
  const conversionBase = paidOrders + pendingOrders + failedOrders + expiredOrders;
  const conversionRate =
    conversionBase > 0 ? Math.round((paidOrders / conversionBase) * 1000) / 10 : 0;

  return {
    totalOrders,
    paidOrders,
    pendingOrders,
    failedOrders,
    expiredOrders,
    refundedOrders,
    midtransPaidCount,
    midtransRevenueIdr,
    midtransPendingCount,
    midtransRefundedIdr,
    avgOrderIdr,
    kofiPaidCount,
    kofiRevenueUsdCents,
    kofiPendingCount,
    kofiRefundedUsdCents,
    avgOrderUsdCents,
    conversionRate,
  };
}

async function loadStatsResetAt(env: PagesContext["env"]): Promise<number | null> {
  try {
    const row = await env.DB.prepare(
      "SELECT stats_reset_at FROM pro_pricing WHERE id = 'default'"
    ).first<{ stats_reset_at: number | null }>();
    const ts = Number(row?.stats_reset_at ?? 0);
    return Number.isFinite(ts) && ts > 0 ? Math.round(ts) : null;
  } catch {
    return null;
  }
}

/**
 * GET /api/admin/revenue
 * Query params:
 *   ?range=all|today|7d|30d|month|since_reset
 *   ?provider=all|midtrans|kofi
 *   ?status=all|paid|pending|failed|expired|refunded
 *   ?q=<search>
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
    const rawRange = (url.searchParams.get("range") ?? "all").trim().toLowerCase();
    const range: RevenueRange = (
      ["all", "today", "7d", "30d", "month", "since_reset"].includes(rawRange)
        ? rawRange
        : "all"
    ) as RevenueRange;
    const providerFilter = (url.searchParams.get("provider") ?? "all").trim().toLowerCase();
    const statusFilter = (url.searchParams.get("status") ?? "all").trim().toLowerCase();
    const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();

    const now = nowUnixSecs();
    const statsResetAt = await loadStatsResetAt(env);

    let allRows: OrderRow[] = [];
    try {
      const res = await env.DB.prepare(
        `SELECT order_id, provider, email, customer_name, amount_idr, currency,
                status, payment_type, license_key, created_at, updated_at, paid_at
         FROM orders
         ORDER BY created_at DESC
         LIMIT 5000`
      ).all<OrderRow>();
      allRows = res.results ?? [];
    } catch {
      // orders table not created yet
      allRows = [];
    }

    let rangeStartTs: number | null = null;
    if (range === "today") {
      rangeStartTs = getWibDayStartUnix(now);
    } else if (range === "7d") {
      rangeStartTs = getWibDayStartUnix(now) - 6 * 86400;
    } else if (range === "30d") {
      rangeStartTs = getWibDayStartUnix(now) - 29 * 86400;
    } else if (range === "month") {
      rangeStartTs = getWibMonthStartUnix(now);
    } else if (range === "since_reset" && statsResetAt) {
      rangeStartTs = statsResetAt;
    }

    const rangedRows = rangeStartTs
      ? allRows.filter((r) => getOrderEffectiveTs(r) >= rangeStartTs!)
      : allRows;

    const allTimeSummary = computeSummary(allRows);
    const summary = computeSummary(rangedRows);

    // Daily trend series (7d for "today"/"7d", 14d or 30d otherwise)
    const chartDays = range === "7d" ? 7 : range === "today" ? 7 : 14;
    const todayStart = getWibDayStartUnix(now);
    const dayBuckets = new Map<
      string,
      {
        date: string;
        midtransRevenueIdr: number;
        kofiRevenueUsdCents: number;
        paidOrders: number;
        midtransPaidCount: number;
        kofiPaidCount: number;
      }
    >();

    for (let i = chartDays - 1; i >= 0; i--) {
      const key = toWibDayKey(todayStart - i * 86400);
      dayBuckets.set(key, {
        date: key,
        midtransRevenueIdr: 0,
        kofiRevenueUsdCents: 0,
        paidOrders: 0,
        midtransPaidCount: 0,
        kofiPaidCount: 0,
      });
    }

    for (const row of allRows) {
      if ((row.status ?? "").toLowerCase() !== "paid") continue;
      const dayKey = toWibDayKey(getOrderEffectiveTs(row));
      const bucket = dayBuckets.get(dayKey);
      if (!bucket) continue;
      const amount = Math.max(0, Number(row.amount_idr) || 0);
      bucket.paidOrders += 1;
      if (isKofiOrder(row)) {
        bucket.kofiPaidCount += 1;
        if (isUsdOrder(row)) bucket.kofiRevenueUsdCents += amount;
      } else {
        bucket.midtransPaidCount += 1;
        if (!isUsdOrder(row)) bucket.midtransRevenueIdr += amount;
      }
    }

    const dailySeries = Array.from(dayBuckets.values());

    // Payment method breakdown (paid orders within selected range)
    const paymentMap = new Map<
      string,
      {
        label: string;
        provider: "midtrans" | "kofi";
        count: number;
        revenueIdr: number;
        revenueUsdCents: number;
      }
    >();

    for (const row of rangedRows) {
      if ((row.status ?? "").toLowerCase() !== "paid") continue;
      const label = normalizePaymentLabel(row);
      const kofi = isKofiOrder(row);
      const usd = isUsdOrder(row);
      const amount = Math.max(0, Number(row.amount_idr) || 0);
      const entry = paymentMap.get(label) ?? {
        label,
        provider: kofi ? "kofi" : "midtrans",
        count: 0,
        revenueIdr: 0,
        revenueUsdCents: 0,
      };
      entry.count += 1;
      if (usd) entry.revenueUsdCents += amount;
      else entry.revenueIdr += amount;
      paymentMap.set(label, entry);
    }

    const byPaymentType = Array.from(paymentMap.values()).sort((a, b) => b.count - a.count);

    const rawLimit = Number(url.searchParams.get("limit") ?? 150);
    const maxOrders = Number.isFinite(rawLimit)
      ? Math.min(2000, Math.max(50, Math.round(rawLimit)))
      : 150;

    // Filtered transaction list (default 150, optional ?limit= up to 2000)
    const filteredOrders = rangedRows
      .filter((row) => {
        if (providerFilter === "midtrans" && isKofiOrder(row)) return false;
        if (providerFilter === "kofi" && !isKofiOrder(row)) return false;
        if (statusFilter !== "all" && (row.status ?? "").toLowerCase() !== statusFilter) {
          return false;
        }
        if (q) {
          const hay = [
            row.order_id,
            row.email,
            row.customer_name ?? "",
            row.license_key ?? "",
            row.payment_type ?? "",
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .slice(0, maxOrders)
      .map((row) => {
        const kofi = isKofiOrder(row);
        const usd = isUsdOrder(row);
        return {
          orderId: row.order_id,
          provider: kofi ? "kofi" : "midtrans",
          email: row.email,
          customerName: row.customer_name,
          amountRaw: Number(row.amount_idr) || 0,
          currency: usd ? "USD" : "IDR",
          status: (row.status ?? "pending").toLowerCase(),
          paymentType: row.payment_type,
          paymentLabel: normalizePaymentLabel(row),
          licenseKey: row.license_key,
          createdAt: Number(row.created_at) || 0,
          paidAt: row.paid_at ? Number(row.paid_at) : null,
        };
      });

    return jsonResponse({
      ok: true,
      range,
      rangeStartTs,
      statsResetAt,
      summary,
      allTimeSummary,
      dailySeries,
      byPaymentType,
      orders: filteredOrders,
    });
  } catch (err) {
    return internalErrorResponse(err);
  }
};
