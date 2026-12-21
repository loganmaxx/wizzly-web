"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  Globe,
  Loader2,
  Receipt,
  RefreshCw,
  Search,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";

type RevenueRange = "all" | "today" | "7d" | "30d" | "month" | "since_reset";
type ChartMetric = "idr" | "usd" | "orders";

interface RevenueSummary {
  totalOrders: number;
  paidOrders: number;
  pendingOrders: number;
  failedOrders: number;
  expiredOrders: number;
  refundedOrders: number;
  midtransPaidCount: number;
  midtransRevenueIdr: number;
  midtransPendingCount: number;
  midtransRefundedIdr: number;
  avgOrderIdr: number;
  kofiPaidCount: number;
  kofiRevenueUsdCents: number;
  kofiPendingCount: number;
  kofiRefundedUsdCents: number;
  avgOrderUsdCents: number;
  conversionRate: number;
}

interface DailyPoint {
  date: string;
  midtransRevenueIdr: number;
  kofiRevenueUsdCents: number;
  paidOrders: number;
  midtransPaidCount: number;
  kofiPaidCount: number;
}

interface PaymentBreakdown {
  label: string;
  provider: "midtrans" | "kofi";
  count: number;
  revenueIdr: number;
  revenueUsdCents: number;
}

interface RevenueOrderItem {
  orderId: string;
  provider: "midtrans" | "kofi";
  email: string;
  customerName: string | null;
  amountRaw: number;
  currency: "IDR" | "USD";
  status: string;
  paymentType: string | null;
  paymentLabel: string;
  licenseKey: string | null;
  createdAt: number;
  paidAt: number | null;
}

interface RevenueApiResponse {
  ok: boolean;
  message?: string;
  range?: RevenueRange;
  rangeStartTs?: number | null;
  statsResetAt?: number | null;
  summary?: RevenueSummary;
  allTimeSummary?: RevenueSummary;
  dailySeries?: DailyPoint[];
  byPaymentType?: PaymentBreakdown[];
  orders?: RevenueOrderItem[];
}

const FX_STORAGE_KEY = "wizzly_admin_usd_idr_rate_v1";

const EMPTY_SUMMARY: RevenueSummary = {
  totalOrders: 0,
  paidOrders: 0,
  pendingOrders: 0,
  failedOrders: 0,
  expiredOrders: 0,
  refundedOrders: 0,
  midtransPaidCount: 0,
  midtransRevenueIdr: 0,
  midtransPendingCount: 0,
  midtransRefundedIdr: 0,
  avgOrderIdr: 0,
  kofiPaidCount: 0,
  kofiRevenueUsdCents: 0,
  kofiPendingCount: 0,
  kofiRefundedUsdCents: 0,
  avgOrderUsdCents: 0,
  conversionRate: 0,
};

function formatIdr(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

function formatUsdFromCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatOrderAmount(order: RevenueOrderItem): string {
  if (order.currency === "USD") {
    return formatUsdFromCents(order.amountRaw);
  }
  return formatIdr(order.amountRaw);
}

function formatDateTime(unixSecs: number | null): string {
  if (!unixSecs) return "-";
  return new Date(unixSecs * 1000).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatShortDay(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", timeZone: "UTC" });
}

function statusMeta(status: string): { label: string; className: string } {
  switch (status) {
    case "paid":
      return {
        label: "Berhasil",
        className: "bg-[#34D399]/14 text-[#34D399] border-[#34D399]/25",
      };
    case "pending":
      return {
        label: "Pending",
        className: "bg-[#FBBF24]/14 text-[#FBBF24] border-[#FBBF24]/25",
      };
    case "refunded":
      return {
        label: "Refund",
        className: "bg-[#C084FC]/14 text-[#C084FC] border-[#C084FC]/25",
      };
    case "expired":
      return {
        label: "Kedaluwarsa",
        className: "bg-[#94A3B8]/14 text-[#94A3B8] border-[#94A3B8]/25",
      };
    case "failed":
      return {
        label: "Gagal",
        className: "bg-[#FB7185]/14 text-[#FB7185] border-[#FB7185]/25",
      };
    default:
      return {
        label: status || "Unknown",
        className: "bg-[#94A3B8]/14 text-[#94A3B8] border-[#94A3B8]/25",
      };
  }
}

export function RevenueManager() {
  const [range, setRange] = useState<RevenueRange>("all");
  const [providerFilter, setProviderFilter] = useState<"all" | "midtrans" | "kofi">("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "paid" | "pending" | "failed" | "expired" | "refunded"
  >("all");
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const [chartMetric, setChartMetric] = useState<ChartMetric>("idr");
  const [hoveredDay, setHoveredDay] = useState<DailyPoint | null>(null);

  const [usdToIdrRate, setUsdToIdrRate] = useState<string>("16000");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statsResetAt, setStatsResetAt] = useState<number | null>(null);
  const [summary, setSummary] = useState<RevenueSummary>(EMPTY_SUMMARY);
  const [allTimeSummary, setAllTimeSummary] = useState<RevenueSummary>(EMPTY_SUMMARY);
  const [dailySeries, setDailySeries] = useState<DailyPoint[]>([]);
  const [byPaymentType, setByPaymentType] = useState<PaymentBreakdown[]>([]);
  const [orders, setOrders] = useState<RevenueOrderItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FX_STORAGE_KEY);
      if (saved && Number(saved) >= 1000) {
        setUsdToIdrRate(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleRateChange = (val: string) => {
    const cleaned = val.replace(/[^\d]/g, "").slice(0, 6);
    setUsdToIdrRate(cleaned);
    if (Number(cleaned) >= 1000) {
      try {
        localStorage.setItem(FX_STORAGE_KEY, cleaned);
      } catch {
        // ignore
      }
    }
  };

  const fetchRevenue = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const supabase = getSupabaseClient();
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) {
        setErrorMsg("Sesi admin tidak ditemukan. Silakan login ulang.");
        return;
      }

      const params = new URLSearchParams();
      params.set("range", range);
      params.set("provider", providerFilter);
      params.set("status", statusFilter);
      if (appliedQuery.trim()) params.set("q", appliedQuery.trim());

      const res = await fetch(`/api/admin/revenue?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = (await res.json()) as RevenueApiResponse;
      if (!res.ok || !json.ok) {
        setErrorMsg(json.message ?? "Gagal memuat data penghasilan.");
        return;
      }

      setStatsResetAt(json.statsResetAt ?? null);
      setSummary(json.summary ?? EMPTY_SUMMARY);
      setAllTimeSummary(json.allTimeSummary ?? EMPTY_SUMMARY);
      setDailySeries(json.dailySeries ?? []);
      setByPaymentType(json.byPaymentType ?? []);
      setOrders(json.orders ?? []);
    } catch {
      setErrorMsg("Tidak dapat terhubung ke API /api/admin/revenue.");
    } finally {
      setLoading(false);
    }
  }, [range, providerFilter, statusFilter, appliedQuery]);

  useEffect(() => {
    void fetchRevenue();
  }, [fetchRevenue]);

  const parsedRate = Math.max(1000, Number(usdToIdrRate) || 16000);
  const estimatedCombinedIdr =
    summary.midtransRevenueIdr + Math.round((summary.kofiRevenueUsdCents / 100) * parsedRate);
  const allTimeCombinedIdr =
    allTimeSummary.midtransRevenueIdr +
    Math.round((allTimeSummary.kofiRevenueUsdCents / 100) * parsedRate);

  const chartMax = useMemo(() => {
    let max = 0;
    for (const p of dailySeries) {
      const v =
        chartMetric === "idr"
          ? p.midtransRevenueIdr
          : chartMetric === "usd"
            ? p.kofiRevenueUsdCents
            : p.paidOrders;
      if (v > max) max = v;
    }
    return max > 0 ? max : 1;
  }, [dailySeries, chartMetric]);

  const totalPaymentCount = useMemo(
    () => byPaymentType.reduce((acc, item) => acc + item.count, 0),
    [byPaymentType]
  );

  const copyText = (value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(value);
    setTimeout(() => setCopiedId((prev) => (prev === value ? null : prev)), 1600);
  };

  const handleExportCsv = () => {
    const header = [
      "Order ID",
      "Provider",
      "Status",
      "Metode",
      "Mata Uang",
      "Nominal",
      "Nama",
      "Email",
      "License Key",
      "Dibuat",
      "Dibayar",
    ];
    const escapeCell = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const rows = orders.map((o) => [
      escapeCell(o.orderId),
      escapeCell(o.provider),
      escapeCell(o.status),
      escapeCell(o.paymentLabel),
      escapeCell(o.currency),
      escapeCell(o.currency === "USD" ? (o.amountRaw / 100).toFixed(2) : String(o.amountRaw)),
      escapeCell(o.customerName ?? ""),
      escapeCell(o.email),
      escapeCell(o.licenseKey ?? ""),
      escapeCell(formatDateTime(o.createdAt)),
      escapeCell(formatDateTime(o.paidAt)),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wizzly-revenue-${range}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const rangeOptions: Array<{ id: RevenueRange; label: string }> = [
    { id: "all", label: "Semua Waktu" },
    { id: "today", label: "Hari Ini" },
    { id: "7d", label: "7 Hari" },
    { id: "30d", label: "30 Hari" },
    { id: "month", label: "Bulan Ini" },
    ...(statsResetAt ? [{ id: "since_reset" as RevenueRange, label: "Sejak Reset" }] : []),
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
  };

  const statusBreakdown = [
    { label: "Berhasil (Paid)", count: summary.paidOrders, color: "bg-[#34D399]" },
    { label: "Menunggu (Pending)", count: summary.pendingOrders, color: "bg-[#FBBF24]" },
    { label: "Kedaluwarsa (Expired)", count: summary.expiredOrders, color: "bg-[#94A3B8]" },
    { label: "Gagal (Failed)", count: summary.failedOrders, color: "bg-[#FB7185]" },
    { label: "Refund", count: summary.refundedOrders, color: "bg-[#C084FC]" },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Filter Range Bar & Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center overflow-x-auto pb-0.5 no-scrollbar">
          <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#0E172E] p-1">
            {rangeOptions.map((opt) => {
              const active = range === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRange(opt.id)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2F7BFF] text-white shadow-sm"
                      : "text-[#9FB0CC] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={orders.length === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-3.5 text-xs font-semibold text-[#D6E2F5] transition hover:border-[#38BDF8]/40 hover:text-white disabled:opacity-45"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => void fetchRevenue()}
            disabled={loading}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-3.5 text-xs font-semibold text-[#D6E2F5] transition hover:border-[#38BDF8]/40 hover:text-white disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-[#38BDF8]" : ""}`} />
            <span className="hidden sm:inline">Muat Ulang</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#FB7185]/30 bg-[#FB7185]/10 px-4 py-3 text-xs text-[#FECDD3]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Primary KPI Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Gross IDR */}
        <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#9FB0CC]">Kotor Midtrans (IDR)</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2F7BFF]/15 text-[#60A5FA]">
              <Wallet className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight tabular-nums text-white">
            {formatIdr(summary.midtransRevenueIdr)}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#7688A8]">
            <span>{summary.midtransPaidCount} order berhasil</span>
            <span aria-hidden="true">·</span>
            <span>Rata-rata {formatIdr(summary.avgOrderIdr)}</span>
          </div>
        </div>

        {/* Gross USD */}
        <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#9FB0CC]">Kotor Ko-fi (USD)</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
              <DollarSign className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight tabular-nums text-white">
            {formatUsdFromCents(summary.kofiRevenueUsdCents)}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#7688A8]">
            <span>{summary.kofiPaidCount} order berhasil</span>
            <span aria-hidden="true">·</span>
            <span>Rata-rata {formatUsdFromCents(summary.avgOrderUsdCents)}</span>
          </div>
        </div>

        {/* Total Paid Orders */}
        <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#9FB0CC]">Total Order Berhasil</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#34D399]/15 text-[#34D399]">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight tabular-nums text-white">
            {summary.paidOrders.toLocaleString("id-ID")}
            <span className="ml-1.5 text-sm font-medium text-[#7688A8]">
              / {summary.totalOrders.toLocaleString("id-ID")} order
            </span>
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#7688A8]">
            <span>Midtrans: {summary.midtransPaidCount}</span>
            <span aria-hidden="true">·</span>
            <span>Ko-fi: {summary.kofiPaidCount}</span>
          </div>
        </div>

        {/* Conversion & Pending */}
        <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#9FB0CC]">Pending &amp; Konversi</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FBBF24]/15 text-[#FBBF24]">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight tabular-nums text-white">
            {summary.conversionRate.toFixed(1)}%
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#7688A8]">
            <span>{summary.pendingOrders} pending</span>
            <span aria-hidden="true">·</span>
            <span>{summary.refundedOrders} refund</span>
          </div>
        </div>
      </div>

      {/* Estimated Combined Gross Revenue Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#2F7BFF]/25 bg-gradient-to-r from-[#2F7BFF]/10 via-[#0E172E] to-[#38BDF8]/8 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#9FB0CC]">
            Estimasi Total Penghasilan Kotor Gabungan (sebelum biaya gateway / fee)
          </p>
          <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
            {formatIdr(estimatedCombinedIdr)}
          </p>
          {range !== "all" && (
            <p className="mt-0.5 text-[11.5px] text-[#7688A8]">
              Total sepanjang waktu:{" "}
              <span className="font-semibold text-[#D6E2F5]">{formatIdr(allTimeCombinedIdr)}</span>{" "}
              ({allTimeSummary.paidOrders} order berhasil)
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-[#070D1D]/80 px-3 py-2 text-xs">
          <span className="text-[#9FB0CC]">Kurs $1 =</span>
          <span className="text-[#7688A8]">Rp</span>
          <input
            type="text"
            inputMode="numeric"
            value={usdToIdrRate}
            onChange={(e) => handleRateChange(e.target.value)}
            aria-label="Kurs USD ke IDR"
            className="w-20 bg-transparent font-mono font-semibold text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Trend Chart + Breakdown */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Daily Revenue Chart */}
        <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5 lg:col-span-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-sm font-bold text-white sm:text-base">
                Tren Pendapatan Harian ({dailySeries.length} Hari Terakhir)
              </h2>
              <p className="mt-0.5 text-xs text-[#7688A8]">
                {hoveredDay ? (
                  <span className="text-[#D6E2F5]">
                    {formatShortDay(hoveredDay.date)} ·{" "}
                    {formatIdr(hoveredDay.midtransRevenueIdr)} ·{" "}
                    {formatUsdFromCents(hoveredDay.kofiRevenueUsdCents)} ({hoveredDay.paidOrders}{" "}
                    order)
                  </span>
                ) : (
                  "Arahkan kursor atau ketuk batang grafik untuk melihat detail harian."
                )}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#070D1D] p-1 text-[11px] font-semibold">
              {(
                [
                  { id: "idr", label: "IDR" },
                  { id: "usd", label: "USD" },
                  { id: "orders", label: "Order" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setChartMetric(m.id)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    chartMetric === m.id
                      ? "bg-[#2F7BFF] text-white"
                      : "text-[#9FB0CC] hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex h-44 items-end gap-1.5 sm:gap-2">
            {dailySeries.map((pt) => {
              const rawVal =
                chartMetric === "idr"
                  ? pt.midtransRevenueIdr
                  : chartMetric === "usd"
                    ? pt.kofiRevenueUsdCents
                    : pt.paidOrders;
              const pct = rawVal > 0 ? Math.max(8, Math.round((rawVal / chartMax) * 100)) : 2;
              const barColor =
                chartMetric === "idr"
                  ? "bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
                  : chartMetric === "usd"
                    ? "bg-gradient-to-t from-[#0284C7] to-[#38BDF8]"
                    : "bg-gradient-to-t from-[#059669] to-[#34D399]";
              const active = hoveredDay?.date === pt.date;

              return (
                <button
                  key={pt.date}
                  type="button"
                  onMouseEnter={() => setHoveredDay(pt)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onClick={() => setHoveredDay((prev) => (prev?.date === pt.date ? null : pt))}
                  aria-label={`${pt.date}: ${pt.paidOrders} order`}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-2 focus:outline-none"
                >
                  <div className="flex h-full w-full items-end">
                    <div
                      style={{ height: `${pct}%` }}
                      className={`w-full rounded-t-md transition-all duration-200 ${
                        rawVal > 0 ? barColor : "bg-white/[0.06]"
                      } ${active ? "opacity-100 ring-1 ring-white/50" : "opacity-85 group-hover:opacity-100"}`}
                    />
                  </div>
                  <span className="truncate font-mono text-[9.5px] text-[#7688A8] sm:text-[10px]">
                    {pt.date.slice(8)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Breakdown Payment Methods & Status */}
        <div className="space-y-4 lg:col-span-4">
          {/* Payment Methods */}
          <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[#38BDF8]" />
              <h2 className="font-display text-sm font-bold text-white">Metode Pembayaran</h2>
            </div>

            {byPaymentType.length === 0 ? (
              <p className="mt-4 text-xs text-[#7688A8]">
                Belum ada transaksi berhasil pada rentang waktu ini.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {byPaymentType.slice(0, 5).map((item) => {
                  const pct =
                    totalPaymentCount > 0
                      ? Math.round((item.count / totalPaymentCount) * 100)
                      : 0;
                  return (
                    <div key={item.label}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#D6E2F5]">
                          {item.provider === "kofi" ? (
                            <Globe className="h-3 w-3 shrink-0 text-[#38BDF8]" />
                          ) : (
                            <CreditCard className="h-3 w-3 shrink-0 text-[#60A5FA]" />
                          )}
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[#9FB0CC]">
                          {item.count}x ·{" "}
                          {item.revenueUsdCents > 0
                            ? formatUsdFromCents(item.revenueUsdCents)
                            : formatIdr(item.revenueIdr)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          style={{ width: `${Math.max(4, pct)}%` }}
                          className={`h-full rounded-full ${
                            item.provider === "kofi" ? "bg-[#38BDF8]" : "bg-[#2F7BFF]"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Status Summary */}
          <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-5">
            <h2 className="font-display text-sm font-bold text-white">Status Order</h2>
            <div className="mt-3.5 space-y-2.5">
              {statusBreakdown.map((st) => (
                <div key={st.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 text-[#9FB0CC]">
                    <span className={`h-2 w-2 rounded-full ${st.color}`} />
                    {st.label}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-white">
                    {st.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Orders List / Table */}
      <div className="rounded-2xl border border-white/10 bg-[#0E172E] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="h-4 w-4 text-[#38BDF8]" />
            <h2 className="font-display text-sm font-bold text-white sm:text-base">
              Riwayat Transaksi ({orders.length})
            </h2>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex w-full gap-2 sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7688A8]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (!e.target.value.trim()) setAppliedQuery("");
                }}
                placeholder="Cari email, order ID, key..."
                className="h-9 w-full rounded-xl border border-white/10 bg-[#070D1D] pl-8 pr-3 text-xs text-white placeholder:text-[#7688A8] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-9 rounded-xl bg-[#2F7BFF] px-3.5 text-xs font-semibold text-white transition hover:bg-[#4B8FFF]"
            >
              Cari
            </button>
          </form>
        </div>

        {/* Provider & Status Filters */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#070D1D] p-1 text-[11px] font-semibold">
            {(
              [
                { id: "all", label: "Semua Channel" },
                { id: "midtrans", label: "Midtrans" },
                { id: "kofi", label: "Ko-fi" },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProviderFilter(p.id)}
                className={`rounded-md px-2.5 py-1 transition ${
                  providerFilter === p.id
                    ? "bg-white/12 text-white"
                    : "text-[#9FB0CC] hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            aria-label="Filter status order"
            className="h-8 rounded-lg border border-white/10 bg-[#070D1D] px-2.5 text-[11px] font-medium text-[#D6E2F5] focus:border-[#38BDF8] focus:outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="paid">Berhasil (Paid)</option>
            <option value="pending">Pending</option>
            <option value="expired">Kedaluwarsa</option>
            <option value="failed">Gagal</option>
            <option value="refunded">Refund</option>
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12 text-xs text-[#9FB0CC]">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#38BDF8]" />
            Memuat data penghasilan...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-xl bg-[#070D1D]/70 px-4 py-10 text-center text-xs text-[#7688A8]">
            Belum ada transaksi yang cocok dengan filter saat ini.
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="mt-4 space-y-2.5 md:hidden">
              {orders.map((order) => {
                const st = statusMeta(order.status);
                return (
                  <div
                    key={order.orderId}
                    className="rounded-xl border border-white/8 bg-[#070D1D]/70 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-sm font-bold tabular-nums text-white">
                          {formatOrderAmount(order)}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#D6E2F5]">{order.email}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${st.className}`}
                      >
                        {st.label}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[11px] text-[#7688A8]">
                      <span>
                        {order.paymentLabel} · {formatDateTime(order.paidAt ?? order.createdAt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(order.orderId)}
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#9FB0CC] hover:text-white"
                      >
                        {copiedId === order.orderId ? (
                          <Check className="h-3 w-3 text-[#34D399]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        {order.orderId.slice(0, 14)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Clean Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-[#7688A8]">
                    <th className="pb-2.5 pr-4">Order ID</th>
                    <th className="pb-2.5 pr-4">Pelanggan</th>
                    <th className="pb-2.5 pr-4">Channel</th>
                    <th className="pb-2.5 pr-4 text-right">Nominal</th>
                    <th className="pb-2.5 pr-4">Status</th>
                    <th className="pb-2.5 pr-4">License Key</th>
                    <th className="pb-2.5 text-right">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {orders.map((order) => {
                    const st = statusMeta(order.status);
                    return (
                      <tr key={order.orderId} className="transition hover:bg-white/[0.02]">
                        <td className="py-3 pr-4">
                          <button
                            type="button"
                            onClick={() => copyText(order.orderId)}
                            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#D6E2F5] hover:text-[#38BDF8]"
                            title="Salin Order ID"
                          >
                            <span>{order.orderId}</span>
                            {copiedId === order.orderId ? (
                              <Check className="h-3 w-3 text-[#34D399]" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-50" />
                            )}
                          </button>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-white">
                            {order.customerName || "—"}
                          </p>
                          <p className="text-[11px] text-[#7688A8]">{order.email}</p>
                        </td>
                        <td className="py-3 pr-4 text-[#9FB0CC]">{order.paymentLabel}</td>
                        <td className="py-3 pr-4 text-right font-mono font-semibold tabular-nums text-white">
                          {formatOrderAmount(order)}
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${st.className}`}
                          >
                            {st.label}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          {order.licenseKey ? (
                            <button
                              type="button"
                              onClick={() => copyText(order.licenseKey!)}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#38BDF8] hover:underline"
                            >
                              <span>{order.licenseKey}</span>
                              {copiedId === order.licenseKey ? (
                                <Check className="h-3 w-3 text-[#34D399]" />
                              ) : (
                                <Copy className="h-3 w-3 opacity-60" />
                              )}
                            </button>
                          ) : (
                            <span className="text-[#7688A8]">—</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap py-3 text-right text-[11.5px] text-[#7688A8]">
                          {formatDateTime(order.paidAt ?? order.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
