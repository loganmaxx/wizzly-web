"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { AdminLang } from "@/components/admin/adminI18n";
import { getSupabaseClient } from "@/lib/supabase";

type RevenueSubTab = "overview" | "analytics" | "orders";
type RevenueRange = "all" | "7d" | "30d" | "month" | "since_reset";
type ProviderFilter = "all" | "midtrans" | "kofi";
type ProfitMode = "gross" | "net";
type ChartType = "bar" | "area";

interface FeeConfig {
  vaFeeIdr: number;
  midtransOtherPct: number;
  kofiPct: number;
  kofiFixedCents: number;
}

interface RevenueSummary {
  totalOrders: number;
  paidOrders: number;
  pendingOrders: number;
  failedOrders: number;
  expiredOrders: number;
  refundedOrders: number;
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
  statsResetAt?: number | null;
  summary?: RevenueSummary;
  orders?: RevenueOrderItem[];
}

interface ChartPoint {
  dateKey: string;
  midIdr: number;
  kofiIdr: number;
  kofiCents: number;
  orders: number;
  feeIdr: number;
  total: number;
  cum: number;
}

const FX_STORAGE_KEY = "wizzly_admin_usd_idr_rate_v1";
const FEE_STORAGE_KEY = "wizzly_admin_fee_config_v1";
const WIB_OFFSET_SECS = 7 * 60 * 60;
const DAY_SECS = 86400;

const DEFAULT_FEES: FeeConfig = {
  vaFeeIdr: 4440, // Rp 4.000 + PPN 11% (actual Midtrans VA fee)
  midtransOtherPct: 0, // Actual QRIS / e-wallet fee = Rp 0
  kofiPct: 10, // Calibrated from $3.99 -> $3.31 & $2.99 -> $2.41
  kofiFixedCents: 28, // $0.28 fixed per Ko-fi transaction
};

const VA_TYPES = new Set(["bank_transfer", "echannel", "permata"]);

function isVaPayment(order: RevenueOrderItem): boolean {
  if (order.provider === "kofi") return false;
  const raw = (order.paymentType ?? "").trim().toLowerCase();
  return VA_TYPES.has(raw) || raw.includes("_va") || order.paymentLabel.toLowerCase().includes("va");
}

function calcFeeUsdCents(order: RevenueOrderItem, fees: FeeConfig): number {
  if (order.status !== "paid" || order.currency !== "USD") return 0;
  return Math.max(0, Math.round(order.amountRaw * (fees.kofiPct / 100) + fees.kofiFixedCents));
}

function calcFeeIdr(order: RevenueOrderItem, fx: number, fees: FeeConfig): number {
  if (order.status !== "paid") return 0;
  if (order.currency === "USD") {
    return Math.round((calcFeeUsdCents(order, fees) / 100) * fx);
  }
  if (isVaPayment(order)) return Math.max(0, Math.round(fees.vaFeeIdr));
  return Math.max(0, Math.round(order.amountRaw * (fees.midtransOtherPct / 100)));
}

function calcGrossIdr(order: RevenueOrderItem, fx: number): number {
  return order.currency === "USD" ? Math.round((order.amountRaw / 100) * fx) : order.amountRaw;
}

function calcNetIdr(order: RevenueOrderItem, fx: number, fees: FeeConfig): number {
  return Math.max(0, calcGrossIdr(order, fx) - calcFeeIdr(order, fx, fees));
}

function fmtIdr(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

function fmtUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function fmtOrderGross(order: RevenueOrderItem): string {
  return order.currency === "USD" ? fmtUsd(order.amountRaw) : fmtIdr(order.amountRaw);
}

function toWibDate(unixSecs: number): Date {
  return new Date((unixSecs + WIB_OFFSET_SECS) * 1000);
}

function toWibDayKey(unixSecs: number): string {
  const d = toWibDate(unixSecs);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function getWibDayStart(unixSecs: number): number {
  return Math.floor((unixSecs + WIB_OFFSET_SECS) / DAY_SECS) * DAY_SECS - WIB_OFFSET_SECS;
}

function getWibMonthStart(unixSecs: number): number {
  const d = toWibDate(unixSecs);
  return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 0, 0, 0) / 1000) - WIB_OFFSET_SECS;
}

function fmtShortDay(isoDate: string, lang: AdminLang): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "id" ? "id-ID" : "en-US", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  });
}

function fmtCompactTime(unixSecs: number | null, lang: AdminLang): string {
  if (!unixSecs) return "-";
  return toWibDate(unixSecs).toLocaleString(lang === "id" ? "id-ID" : "en-US", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function getEffectiveTs(order: RevenueOrderItem): number {
  if (order.status === "paid" && order.paidAt && order.paidAt > 0) return order.paidAt;
  return order.createdAt || 0;
}

function statusBadge(status: string, isId: boolean) {
  switch (status) {
    case "paid":
      return {
        label: isId ? "Lunas" : "Paid",
        cls: "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      };
    case "pending":
      return {
        label: "Pending",
        cls: "bg-amber-500/14 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
      };
    case "refunded":
      return {
        label: "Refund",
        cls: "bg-violet-500/14 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
      };
    case "failed":
      return {
        label: isId ? "Gagal" : "Failed",
        cls: "bg-rose-500/12 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
      };
    case "expired":
      return {
        label: isId ? "Kedaluwarsa" : "Expired",
        cls: "bg-[#EFF2F8] text-[#5A6785] dark:bg-white/10 dark:text-[#A1A1AA]",
      };
    default:
      return {
        label: status,
        cls: "bg-[#EFF2F8] text-[#5A6785] dark:bg-white/10 dark:text-[#A1A1AA]",
      };
  }
}

export function RevenueManager({ lang = "id" }: { lang?: AdminLang }) {
  const isId = lang === "id";

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statsResetAt, setStatsResetAt] = useState<number | null>(null);
  const [allOrders, setAllOrders] = useState<RevenueOrderItem[]>([]);
  const [allTimeTotalCount, setAllTimeTotalCount] = useState<number>(0);

  // Calm Clean V2 state
  const [subTab, setSubTab] = useState<RevenueSubTab>("overview");
  const [range, setRange] = useState<RevenueRange>("30d");
  const [provider, setProvider] = useState<ProviderFilter>("all");
  const [profitMode, setProfitMode] = useState<ProfitMode>("net");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [fxRateRaw, setFxRateRaw] = useState("16200");
  const [fees, setFees] = useState<FeeConfig>(DEFAULT_FEES);

  // Orders filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Sheets / Modals
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<RevenueOrderItem | null>(null);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    try {
      const savedFx = localStorage.getItem(FX_STORAGE_KEY);
      if (savedFx && Number(savedFx) >= 1000) setFxRateRaw(savedFx);

      const savedFees = localStorage.getItem(FEE_STORAGE_KEY);
      if (savedFees) {
        const parsed = JSON.parse(savedFees) as Partial<FeeConfig>;
        setFees({
          vaFeeIdr: Number.isFinite(parsed.vaFeeIdr) ? Math.max(0, Number(parsed.vaFeeIdr)) : DEFAULT_FEES.vaFeeIdr,
          midtransOtherPct: Number.isFinite(parsed.midtransOtherPct)
            ? Math.max(0, Number(parsed.midtransOtherPct))
            : DEFAULT_FEES.midtransOtherPct,
          kofiPct: Number.isFinite(parsed.kofiPct) ? Math.max(0, Number(parsed.kofiPct)) : DEFAULT_FEES.kofiPct,
          kofiFixedCents: Number.isFinite(parsed.kofiFixedCents)
            ? Math.max(0, Number(parsed.kofiFixedCents))
            : DEFAULT_FEES.kofiFixedCents,
        });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!settingsOpen && !selectedOrder) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettingsOpen(false);
        setSelectedOrder(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen, selectedOrder]);

  const fx = Math.max(1000, Number(fxRateRaw) || 16200);

  const updateFx = (val: string) => {
    const cleaned = val.replace(/[^\d]/g, "").slice(0, 6);
    setFxRateRaw(cleaned);
    if (Number(cleaned) >= 1000) {
      try {
        localStorage.setItem(FX_STORAGE_KEY, cleaned);
      } catch {
        // ignore
      }
    }
  };

  const updateFee = (patch: Partial<FeeConfig>) => {
    setFees((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(FEE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetFees = () => {
    setFees(DEFAULT_FEES);
    try {
      localStorage.setItem(FEE_STORAGE_KEY, JSON.stringify(DEFAULT_FEES));
    } catch {
      // ignore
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
        setErrorMsg(
          isId ? "Sesi admin tidak ditemukan. Silakan login ulang." : "Admin session expired. Please sign in again."
        );
        return;
      }

      const res = await fetch("/api/admin/revenue?range=all&limit=2000", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = (await res.json()) as RevenueApiResponse;
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.message ?? (isId ? "Gagal memuat data penghasilan." : "Failed to load revenue data.")
        );
        return;
      }

      setStatsResetAt(json.statsResetAt ?? null);
      setAllOrders(json.orders ?? []);
      setAllTimeTotalCount(json.summary?.totalOrders ?? (json.orders?.length ?? 0));
    } catch {
      setErrorMsg(
        isId ? "Tidak dapat terhubung ke server penghasilan." : "Could not reach the revenue API."
      );
    } finally {
      setLoading(false);
    }
  }, [isId]);

  useEffect(() => {
    void fetchRevenue();
  }, [fetchRevenue]);

  const nowSecs = Math.floor(Date.now() / 1000);

  const rangeStartTs = useMemo(() => {
    if (range === "7d") return getWibDayStart(nowSecs) - 6 * DAY_SECS;
    if (range === "30d") return getWibDayStart(nowSecs) - 29 * DAY_SECS;
    if (range === "month") return getWibMonthStart(nowSecs);
    if (range === "since_reset" && statsResetAt) return statsResetAt;
    return null;
  }, [range, statsResetAt, nowSecs]);

  const rangedOrders = useMemo(
    () =>
      allOrders.filter((o) => {
        if (rangeStartTs && getEffectiveTs(o) < rangeStartTs) return false;
        if (provider !== "all" && o.provider !== provider) return false;
        return true;
      }),
    [allOrders, rangeStartTs, provider]
  );

  const prevOrders = useMemo(() => {
    if (!rangeStartTs) return [];
    const span = Math.max(DAY_SECS, nowSecs - rangeStartTs);
    const prevStart = rangeStartTs - span;
    return allOrders.filter((o) => {
      const ts = getEffectiveTs(o);
      if (ts < prevStart || ts >= rangeStartTs) return false;
      if (provider !== "all" && o.provider !== provider) return false;
      return true;
    });
  }, [allOrders, rangeStartTs, provider, nowSecs]);

  const stats = useMemo(() => {
    const paid = rangedOrders.filter((o) => o.status === "paid");
    const pending = rangedOrders.filter((o) => o.status === "pending");
    const failed = rangedOrders.filter((o) => o.status === "failed");
    const expired = rangedOrders.filter((o) => o.status === "expired");
    const refunded = rangedOrders.filter((o) => o.status === "refunded");

    const midPaid = paid.filter((o) => o.provider === "midtrans");
    const kofiPaid = paid.filter((o) => o.provider === "kofi");

    const grossMidIdr = midPaid.reduce((s, o) => s + o.amountRaw, 0);
    const midFeeIdr = midPaid.reduce((s, o) => s + calcFeeIdr(o, fx, fees), 0);
    const netMidIdr = Math.max(0, grossMidIdr - midFeeIdr);

    const grossKofiCents = kofiPaid.reduce((s, o) => s + o.amountRaw, 0);
    const kofiFeeCents = kofiPaid.reduce((s, o) => s + calcFeeUsdCents(o, fees), 0);
    const netKofiCents = Math.max(0, grossKofiCents - kofiFeeCents);

    const grossCombinedIdr = paid.reduce((s, o) => s + calcGrossIdr(o, fx), 0);
    const totalFeeIdr = paid.reduce((s, o) => s + calcFeeIdr(o, fx, fees), 0);
    const netCombinedIdr = Math.max(0, grossCombinedIdr - totalFeeIdr);

    const shownTotal = profitMode === "net" ? netCombinedIdr : grossCombinedIdr;
    const shownMid = profitMode === "net" ? netMidIdr : grossMidIdr;
    const shownKofiCents = profitMode === "net" ? netKofiCents : grossKofiCents;

    const prevPaid = prevOrders.filter((o) => o.status === "paid");
    const prevVal = prevPaid.reduce(
      (s, o) => s + (profitMode === "net" ? calcNetIdr(o, fx, fees) : calcGrossIdr(o, fx)),
      0
    );
    const deltaPct = prevVal > 0 ? ((shownTotal - prevVal) / prevVal) * 100 : null;

    const convBase = paid.length + pending.length + failed.length + expired.length;
    const convRate = convBase > 0 ? (paid.length / convBase) * 100 : 0;

    const earliestTs =
      rangeStartTs ??
      (paid.length > 0 ? Math.min(...paid.map((o) => getEffectiveTs(o))) : nowSecs - 30 * DAY_SECS);
    const spanDays = Math.max(1, Math.round((nowSecs - earliestTs) / DAY_SECS));
    const runRate30d = (shownTotal / spanDays) * 30;

    // Heatmap & quality
    const hourMap = new Map<number, number>();
    const heatmap = Array.from({ length: 7 }, () => Array<number>(8).fill(0));
    const emailCounts = new Map<string, number>();
    let settleMins = 0;
    let settleCount = 0;

    for (const o of paid) {
      const ts = getEffectiveTs(o);
      const d = toWibDate(ts);
      const hr = d.getUTCHours();
      hourMap.set(hr, (hourMap.get(hr) ?? 0) + 1);
      const dow = (d.getUTCDay() + 6) % 7;
      heatmap[dow][Math.floor(hr / 3)] += 1;

      const em = o.email.toLowerCase();
      emailCounts.set(em, (emailCounts.get(em) ?? 0) + 1);

      if (o.paidAt && o.paidAt >= o.createdAt && o.createdAt > 0) {
        const diff = (o.paidAt - o.createdAt) / 60;
        if (diff <= 1440) {
          settleMins += diff;
          settleCount += 1;
        }
      }
    }

    const peakHour = Array.from(hourMap.entries()).sort((a, b) => b[1] - a[1])[0] ?? null;
    const repeatEmails = Array.from(emailCounts.values()).filter((c) => c >= 2).length;
    const repeatPct = emailCounts.size > 0 ? (repeatEmails / emailCounts.size) * 100 : 0;
    const avgSettleMins = settleCount > 0 ? settleMins / settleCount : 0;
    const pendingRiskIdr = pending
      .filter((o) => nowSecs - o.createdAt > 1800)
      .reduce((s, o) => s + calcGrossIdr(o, fx), 0);
    const refundRatio =
      paid.length + refunded.length > 0 ? (refunded.length / (paid.length + refunded.length)) * 100 : 0;

    // Methods
    const mMap = new Map<
      string,
      { label: string; provider: "midtrans" | "kofi"; count: number; grossIdr: number; feeIdr: number }
    >();
    for (const o of paid) {
      const cur = mMap.get(o.paymentLabel) ?? {
        label: o.paymentLabel,
        provider: o.provider,
        count: 0,
        grossIdr: 0,
        feeIdr: 0,
      };
      cur.count += 1;
      cur.grossIdr += calcGrossIdr(o, fx);
      cur.feeIdr += calcFeeIdr(o, fx, fees);
      mMap.set(o.paymentLabel, cur);
    }
    const methods = Array.from(mMap.values()).sort((a, b) => b.grossIdr - a.grossIdr);

    // Chart points
    const cMap = new Map<string, Omit<ChartPoint, "total" | "cum">>();
    if (range === "7d" || range === "30d") {
      const days = range === "7d" ? 7 : 14;
      const t0 = getWibDayStart(nowSecs);
      for (let i = days - 1; i >= 0; i -= 1) {
        const k = toWibDayKey(t0 - i * DAY_SECS);
        cMap.set(k, { dateKey: k, midIdr: 0, kofiIdr: 0, kofiCents: 0, orders: 0, feeIdr: 0 });
      }
    }
    for (const o of paid) {
      const k = toWibDayKey(getEffectiveTs(o));
      const cur = cMap.get(k) ?? { dateKey: k, midIdr: 0, kofiIdr: 0, kofiCents: 0, orders: 0, feeIdr: 0 };
      const v = profitMode === "net" ? calcNetIdr(o, fx, fees) : calcGrossIdr(o, fx);
      if (o.provider === "midtrans") cur.midIdr += v;
      else {
        cur.kofiIdr += v;
        cur.kofiCents +=
          profitMode === "net" ? Math.max(0, o.amountRaw - calcFeeUsdCents(o, fees)) : o.amountRaw;
      }
      cur.orders += 1;
      cur.feeIdr += calcFeeIdr(o, fx, fees);
      cMap.set(k, cur);
    }
    const rawPts = Array.from(cMap.values())
      .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
      .slice(-21);
    let cum = 0;
    const chartPoints: ChartPoint[] = rawPts.map((pt) => {
      const total = pt.midIdr + pt.kofiIdr;
      cum += total;
      return { ...pt, total, cum };
    });

    const feePct = grossCombinedIdr > 0 ? (totalFeeIdr / grossCombinedIdr) * 100 : 0;

    return {
      paid,
      pendingCount: pending.length,
      grossCombinedIdr,
      totalFeeIdr,
      shownTotal,
      shownMid,
      shownKofiCents,
      deltaPct,
      convRate,
      runRate30d,
      peakHour,
      heatmap,
      repeatPct,
      avgSettleMins,
      pendingRiskIdr,
      refundRatio,
      methods,
      chartPoints,
      feePct,
    };
  }, [rangedOrders, prevOrders, fx, fees, profitMode, range, rangeStartTs, nowSecs]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...rangedOrders]
      .filter((o) => {
        if (statusFilter === "paid" && o.status !== "paid") return false;
        if (statusFilter === "pending" && o.status !== "pending") return false;
        if (statusFilter === "other" && (o.status === "paid" || o.status === "pending")) return false;
        if (q) {
          const hay = `${o.orderId} ${o.email} ${o.customerName ?? ""} ${o.licenseKey ?? ""} ${o.paymentLabel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => getEffectiveTs(b) - getEffectiveTs(a));
  }, [rangedOrders, statusFilter, searchQuery]);

  const recentOrders = useMemo(
    () => [...rangedOrders].sort((a, b) => getEffectiveTs(b) - getEffectiveTs(a)).slice(0, 5),
    [rangedOrders]
  );

  const copyText = (val: string, tag: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedTag(tag);
    window.setTimeout(() => setCopiedTag(null), 1600);
  };

  const handleExportCsv = () => {
    const headers = [
      "Order ID",
      "Provider",
      "Status",
      "Email",
      "Name",
      "Method",
      "Currency",
      "Gross Original",
      "Gross IDR (FX)",
      "Est Fee IDR",
      "Est Net IDR",
      "License Key",
      "Time (WIB)",
    ];
    const rows = filteredOrders.map((o) => {
      const orig = o.currency === "USD" ? (o.amountRaw / 100).toFixed(2) : String(o.amountRaw);
      const gross = calcGrossIdr(o, fx);
      const fee = calcFeeIdr(o, fx, fees);
      const net = Math.max(0, gross - fee);
      return [
        o.orderId,
        o.provider,
        o.status,
        o.email,
        o.customerName ?? "",
        o.paymentLabel,
        o.currency,
        orig,
        String(gross),
        String(fee),
        String(net),
        o.licenseKey ?? "",
        fmtCompactTime(getEffectiveTs(o), lang),
      ]
        .map((c) => `"${String(c).replace(/"/g, '""')}"`)
        .join(",");
    });
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wizzly-revenue-${range}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // SVG chart
  const pts = stats.chartPoints;
  const maxVal = Math.max(1, ...pts.map((p) => (chartType === "area" ? p.cum : p.total)));
  const peakIdx = pts.reduce((b, p, i) => (p.total > (pts[b]?.total ?? 0) ? i : b), 0);
  const svgW = 640;
  const svgH = 190;
  const padL = 12;
  const padR = 12;
  const padT = 14;
  const padB = 28;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const stepX = plotW / Math.max(1, pts.length);
  const coords = pts.map((p, i) => [
    padL + i * stepX + stepX / 2,
    padT + plotH - (p.cum / maxVal) * plotH,
  ]);
  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
  const areaPath =
    coords.length > 0
      ? `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${padT + plotH} L${coords[0][0].toFixed(1)},${padT + plotH} Z`
      : "";
  const hoveredPt = hoveredIdx !== null ? pts[hoveredIdx] ?? null : null;

  const dayNames = isId ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hourBlocks = [0, 3, 6, 9, 12, 15, 18, 21];
  const maxHeat = Math.max(1, ...stats.heatmap.flat());

  const rangeOptions: Array<{ id: RevenueRange; label: string }> = [
    { id: "7d", label: isId ? "7H" : "7D" },
    { id: "30d", label: isId ? "30H" : "30D" },
    { id: "month", label: isId ? "Bulan ini" : "Month" },
    ...(statsResetAt ? [{ id: "since_reset" as RevenueRange, label: isId ? "Sejak Reset" : "Reset" }] : []),
    { id: "all", label: isId ? "Semua" : "All" },
  ];

  const displayAmount = (o: RevenueOrderItem) => {
    if (o.currency === "USD") {
      const cents = profitMode === "net" ? Math.max(0, o.amountRaw - calcFeeUsdCents(o, fees)) : o.amountRaw;
      return fmtUsd(cents);
    }
    return fmtIdr(profitMode === "net" ? calcNetIdr(o, fx, fees) : o.amountRaw);
  };

  return (
    <div className="mx-auto max-w-[1040px] space-y-5">
      {/* 1. Single-Row Sub-Tabs + Range Strip + 1 Filter Button */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex w-full rounded-full bg-[#EFF2F8] p-1 text-xs font-bold md:w-auto dark:bg-[#18181F]">
          {(
            [
              ["overview", isId ? "Ringkasan" : "Overview"],
              ["analytics", isId ? "Analitik" : "Analytics"],
              ["orders", isId ? "Transaksi" : "Orders"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex-1 cursor-pointer rounded-full px-4 py-2 transition md:flex-none ${
                subTab === id
                  ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                  : "text-[#5A6785] hover:text-[#10204A] dark:text-[#A1A1AA] dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 md:justify-end">
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-bold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {rangeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRange(opt.id)}
                className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 transition ${
                  range === opt.id
                    ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                    : "border border-[var(--band-border)] bg-white text-[#5A6785] dark:border-white/10 dark:bg-[#111115] dark:text-[#A1A1AA]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-white px-3 text-xs font-bold text-[#10204A] transition hover:border-[var(--border-strong)] dark:border-white/10 dark:bg-[#111115] dark:text-[#FAFAFA]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isId ? "Filter & Atur" : "Filters"}</span>
          </button>
        </div>
      </div>

      {/* Subtle Active Filter Caption */}
      <p className="text-xs text-[#8894B0] dark:text-[#71717A]">
        {isId ? "Mode" : "Mode"}:{" "}
        <strong className="text-[#10204A] dark:text-[#E4E4E7]">
          {profitMode === "net" ? (isId ? "Est. Bersih" : "Est. Net") : isId ? "Kotor" : "Gross"}
        </strong>{" "}
        · {provider === "all" ? (isId ? "Semua kanal" : "All channels") : provider === "midtrans" ? "Midtrans" : "Ko-fi"} ·
        {" "}{isId ? "Kurs" : "FX"} Rp {fx.toLocaleString("id-ID")}/USD · VA {fmtIdr(fees.vaFeeIdr)} · Ko-fi {fees.kofiPct}% + ${(fees.kofiFixedCents / 100).toFixed(2)}
      </p>

      {errorMsg && (
        <div className="flex items-start gap-2 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {allTimeTotalCount > allOrders.length && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-300">
          {isId
            ? `Menampilkan ${allOrders.length} transaksi terbaru dari ${allTimeTotalCount}. Deploy Functions terbaru untuk memuat hingga 2.000 order.`
            : `Showing latest ${allOrders.length} of ${allTimeTotalCount} orders. Deploy updated Functions to load up to 2,000.`}
        </div>
      )}

      {loading && allOrders.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-[28px] border border-[var(--band-border)] bg-white dark:border-white/10 dark:bg-[#111115]">
          <Loader2 className="h-6 w-6 animate-spin text-[#1557E6] dark:text-[#FFD24A]" />
        </div>
      ) : subTab === "overview" ? (
        /* ===================== SUB-TAB 1: RINGKASAN ===================== */
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            {/* Hero Yellow Revenue Card */}
            <div className="hero-pixel-dots flex flex-col justify-between rounded-[28px] bg-[#FFD24A] p-6 text-[#10204A] sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                  {profitMode === "net"
                    ? isId
                      ? "Est. Terima Bersih"
                      : "Est. Net Revenue"
                    : isId
                      ? "Total Penghasilan Kotor"
                      : "Total Gross Revenue"}
                </span>
                <span className="rounded-full bg-[#10204A] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFD24A]">
                  {stats.deltaPct !== null && range !== "all"
                    ? `${stats.deltaPct >= 0 ? "▲ +" : "▼ "}${stats.deltaPct.toFixed(1)}%`
                    : `${stats.paid.length} ${isId ? "lunas" : "paid"}`}
                </span>
              </div>

              <div className="font-display my-5 text-4xl font-black tracking-tight tabular-nums sm:text-[44px]">
                {fmtIdr(stats.shownTotal)}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#10204A]/14 pt-4 text-xs font-bold">
                <span>
                  Midtrans · <span className="tabular-nums">{fmtIdr(stats.shownMid)}</span>
                </span>
                <span>
                  Ko-fi · <span className="tabular-nums">{fmtUsd(stats.shownKofiCents)}</span>
                </span>
              </div>
            </div>

            {/* 3 Clean Quiet KPI Tiles */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-white p-5 dark:border-white/[0.09] dark:bg-[#111115]">
                <span className="text-xs font-semibold text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Order Lunas" : "Paid Orders"}
                </span>
                <div className="font-display mt-2 text-3xl font-black tabular-nums">{stats.paid.length}</div>
                <span className="mt-1 text-xs text-[#8894B0] dark:text-[#71717A]">
                  {stats.pendingCount} pending
                </span>
              </div>

              <div className="flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-white p-5 dark:border-white/[0.09] dark:bg-[#111115]">
                <span className="text-xs font-semibold text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Konversi" : "Conversion"}
                </span>
                <div className="font-display mt-2 text-3xl font-black tabular-nums">
                  {stats.convRate.toFixed(0)}%
                </div>
                <span className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {stats.convRate >= 70 ? (isId ? "Sangat sehat" : "Healthy") : "Normal"}
                </span>
              </div>

              <div className="col-span-2 flex items-center justify-between gap-3 rounded-[24px] border border-[var(--band-border)] bg-white p-5 dark:border-white/[0.09] dark:bg-[#111115]">
                <div>
                  <span className="text-xs font-semibold text-[#5A6785] dark:text-[#A1A1AA]">
                    {isId ? "Proyeksi 30 Hari" : "30-Day Run-Rate"}
                  </span>
                  <div className="font-display mt-1 text-xl font-black tabular-nums">
                    {fmtIdr(stats.runRate30d)}
                  </div>
                </div>
                <div className="text-right text-xs">
                  <div className="text-[#8894B0] dark:text-[#71717A]">
                    {isId ? "Jam ramai (WIB)" : "Peak hour (WIB)"}
                  </div>
                  <div className="mt-0.5 font-mono font-bold">
                    {stats.peakHour ? `${String(stats.peakHour[0]).padStart(2, "0")}:00 WIB` : "-"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Trend Chart */}
          <div className="relative rounded-[28px] border border-[var(--band-border)] bg-white p-5 sm:p-6 dark:border-white/[0.09] dark:bg-[#111115]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold">
                  {isId ? "Tren Penjualan" : "Revenue Trend"}
                </h2>
                <p className="text-xs text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Pergerakan pemasukan harian" : "Daily revenue movement"}
                </p>
              </div>
              <div className="inline-flex rounded-full bg-[#EFF2F8] p-1 text-xs font-bold dark:bg-[#18181F]">
                <button
                  type="button"
                  onClick={() => setChartType("bar")}
                  className={`cursor-pointer rounded-full px-3 py-1 transition ${
                    chartType === "bar"
                      ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                      : "text-[#5A6785] dark:text-[#A1A1AA]"
                  }`}
                >
                  {isId ? "Harian" : "Daily"}
                </button>
                <button
                  type="button"
                  onClick={() => setChartType("area")}
                  className={`cursor-pointer rounded-full px-3 py-1 transition ${
                    chartType === "area"
                      ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                      : "text-[#5A6785] dark:text-[#A1A1AA]"
                  }`}
                >
                  Total
                </button>
              </div>
            </div>

            <div className="relative mt-5 h-[190px] w-full">
              {pts.length === 0 ? (
                <div className="flex h-full items-center justify-center text-xs text-[#8894B0] dark:text-[#71717A]">
                  {isId ? "Belum ada transaksi lunas pada periode ini." : "No paid orders in this period."}
                </div>
              ) : (
                <>
                  <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-full w-full">
                    {chartType === "area" ? (
                      <g>
                        <defs>
                          <linearGradient id="revCleanArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1557E6" stopOpacity={0.28} />
                            <stop offset="100%" stopColor="#1557E6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <path d={areaPath} fill="url(#revCleanArea)" />
                        <path
                          d={linePath}
                          fill="none"
                          stroke="#1557E6"
                          strokeWidth={3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {coords.map((c, i) => (
                          <circle
                            key={pts[i].dateKey}
                            cx={c[0]}
                            cy={c[1]}
                            r={hoveredIdx === i ? 5 : 3}
                            fill={i === peakIdx ? "#FFD24A" : "#1557E6"}
                          />
                        ))}
                      </g>
                    ) : (
                      pts.map((p, i) => {
                        const bw = Math.max(8, Math.min(32, stepX * 0.56));
                        const x = padL + i * stepX + (stepX - bw) / 2;
                        const h = (p.total / maxVal) * plotH;
                        return (
                          <rect
                            key={p.dateKey}
                            x={x}
                            y={padT + plotH - (p.total > 0 ? Math.max(3, h) : 0)}
                            width={bw}
                            height={p.total > 0 ? Math.max(3, h) : 0}
                            rx={6}
                            fill={i === peakIdx && p.total > 0 ? "#FFD24A" : "#1557E6"}
                            fillOpacity={hoveredIdx === null || hoveredIdx === i ? 1 : 0.45}
                          />
                        );
                      })
                    )}

                    {pts.map((p, i) => {
                      const stride = pts.length > 14 ? 3 : pts.length > 9 ? 2 : 1;
                      if (i % stride !== 0 && i !== pts.length - 1) return null;
                      return (
                        <text
                          key={`xl-${p.dateKey}`}
                          x={padL + i * stepX + stepX / 2}
                          y={svgH - 6}
                          textAnchor="middle"
                          fontSize={11}
                          fill="currentColor"
                          fillOpacity={0.48}
                          className="font-mono"
                        >
                          {fmtShortDay(p.dateKey, lang)}
                        </text>
                      );
                    })}

                    {pts.map((p, i) => (
                      <rect
                        key={`ht-${p.dateKey}`}
                        x={padL + i * stepX}
                        y={padT}
                        width={stepX}
                        height={plotH}
                        fill="transparent"
                        onMouseEnter={() => setHoveredIdx(i)}
                        onMouseLeave={() => setHoveredIdx(null)}
                      />
                    ))}
                  </svg>

                  {hoveredPt && hoveredIdx !== null && (
                    <div
                      className="pointer-events-none absolute top-1 z-20 hidden rounded-2xl border border-[var(--border-strong)] bg-white px-3 py-2 text-xs shadow-lg sm:block dark:border-white/15 dark:bg-[#18181F]"
                      style={{
                        left:
                          hoveredIdx > pts.length * 0.6
                            ? `calc(${((hoveredIdx + 0.5) / pts.length) * 100}% - 165px)`
                            : `calc(${((hoveredIdx + 0.5) / pts.length) * 100}% + 8px)`,
                      }}
                    >
                      <div className="font-extrabold">{fmtShortDay(hoveredPt.dateKey, lang)}</div>
                      <div className="font-mono font-bold tabular-nums">{fmtIdr(hoveredPt.total)}</div>
                      <div className="text-[11px] text-[#8894B0]">{hoveredPt.orders} order</div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Quiet Recent Orders List */}
          <div className="overflow-hidden rounded-[28px] border border-[var(--band-border)] bg-white dark:border-white/[0.09] dark:bg-[#111115]">
            <div className="flex items-center justify-between border-b border-[var(--band-border)] px-5 py-4 sm:px-6 dark:border-white/[0.08]">
              <h2 className="text-base font-extrabold">
                {isId ? "Transaksi Terbaru" : "Recent Orders"}
              </h2>
              <button
                type="button"
                onClick={() => setSubTab("orders")}
                className="cursor-pointer text-xs font-bold text-[#1557E6] dark:text-[#FFD24A]"
              >
                {isId ? "Lihat semua →" : "View all →"}
              </button>
            </div>
            <div className="divide-y divide-[var(--band-border)] dark:divide-white/[0.06]">
              {recentOrders.length === 0 ? (
                <p className="px-6 py-8 text-center text-xs text-[#8894B0] dark:text-[#71717A]">
                  {isId ? "Belum ada transaksi." : "No orders yet."}
                </p>
              ) : (
                recentOrders.map((o) => {
                  const sb = statusBadge(o.status, isId);
                  return (
                    <button
                      key={o.orderId}
                      type="button"
                      onClick={() => setSelectedOrder(o)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-[#F6F7FB] sm:px-6 dark:hover:bg-white/[0.03]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold">
                          {o.customerName || o.email.split("@")[0]}{" "}
                          <span className="font-normal text-[#8894B0] dark:text-[#71717A]">
                            · {o.paymentLabel}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-[#8894B0] dark:text-[#71717A]">
                          {fmtCompactTime(getEffectiveTs(o), lang)}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-sm font-extrabold tabular-nums">{displayAmount(o)}</div>
                        <span className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-bold ${sb.cls}`}>
                          {sb.label}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : subTab === "analytics" ? (
        /* ===================== SUB-TAB 2: ANALITIK ===================== */
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Methods */}
            <div className="space-y-4 rounded-[28px] border border-[var(--band-border)] bg-white p-6 dark:border-white/[0.09] dark:bg-[#111115]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold">
                    {isId ? "Metode Pembayaran" : "Payment Methods"}
                  </h2>
                  <p className="text-xs text-[#5A6785] dark:text-[#A1A1AA]">
                    {isId ? "Potongan fee aktual per kanal" : "Actual gateway fees per channel"}
                  </p>
                </div>
                <span className="rounded-full bg-rose-500/12 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-700 dark:text-rose-300">
                  Fee {stats.feePct.toFixed(1)}%
                </span>
              </div>

              <div className="space-y-4 text-xs">
                {stats.methods.length === 0 ? (
                  <p className="text-[#8894B0] dark:text-[#71717A]">
                    {isId ? "Belum ada transaksi lunas." : "No paid orders yet."}
                  </p>
                ) : (
                  stats.methods.map((m) => {
                    const share = stats.grossCombinedIdr > 0 ? (m.grossIdr / stats.grossCombinedIdr) * 100 : 0;
                    const shown = profitMode === "net" ? Math.max(0, m.grossIdr - m.feeIdr) : m.grossIdr;
                    const barColor =
                      m.provider === "kofi"
                        ? "bg-[#8B5CF6]"
                        : m.label.toLowerCase().includes("va") || m.label.toLowerCase().includes("bank")
                          ? "bg-[#FFD24A]"
                          : m.label.toLowerCase().includes("qris")
                            ? "bg-[#1557E6]"
                            : "bg-emerald-500";
                    return (
                      <div key={m.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-2 font-bold">
                          <span className="truncate">
                            {m.label} ({m.count})
                          </span>
                          <span className="shrink-0 tabular-nums">
                            {fmtIdr(shown)}
                            {m.feeIdr > 0 && (
                              <span className="ml-1 font-normal text-[#8894B0]">
                                · fee {fmtIdr(m.feeIdr)}
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[#EFF2F8] dark:bg-[#1B1B22]">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.max(2, share)}%` }} />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Order Quality */}
            <div className="space-y-3 rounded-[28px] border border-[var(--band-border)] bg-white p-6 dark:border-white/[0.09] dark:bg-[#111115]">
              <div>
                <h2 className="text-base font-extrabold">
                  {isId ? "Perilaku & Kualitas Order" : "Order Quality & Behavior"}
                </h2>
                <p className="text-xs text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Ringkasan kesehatan checkout" : "Checkout health snapshot"}
                </p>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F6F7FB] p-4 text-xs dark:bg-[#18181F]">
                <span className="font-semibold">{isId ? "Rata-rata waktu bayar" : "Avg settlement time"}</span>
                <strong className="font-mono text-sm">
                  {stats.avgSettleMins.toFixed(1)} {isId ? "menit" : "min"}
                </strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F6F7FB] p-4 text-xs dark:bg-[#18181F]">
                <span className="font-semibold">{isId ? "Pembeli berulang (≥2 order)" : "Repeat buyers (≥2 orders)"}</span>
                <strong className="font-mono text-sm">{stats.repeatPct.toFixed(1)}%</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F6F7FB] p-4 text-xs dark:bg-[#18181F]">
                <span className="font-semibold">{isId ? "Pending > 30 menit" : "Pending > 30 min"}</span>
                <strong className="font-mono text-sm text-amber-600 dark:text-amber-400">
                  {fmtIdr(stats.pendingRiskIdr)}
                </strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F6F7FB] p-4 text-xs dark:bg-[#18181F]">
                <span className="font-semibold">{isId ? "Rasio refund" : "Refund ratio"}</span>
                <strong className="font-mono text-sm text-rose-600 dark:text-rose-400">
                  {stats.refundRatio.toFixed(1)}%
                </strong>
              </div>
            </div>
          </div>

          {/* Heatmap */}
          <div className="rounded-[28px] border border-[var(--band-border)] bg-white p-6 dark:border-white/[0.09] dark:bg-[#111115]">
            <div className="mb-4">
              <h2 className="text-base font-extrabold">
                {isId ? "Waktu Beli Puncak (WIB)" : "Peak Purchase Hours (WIB)"}
              </h2>
              <p className="text-xs text-[#5A6785] dark:text-[#A1A1AA]">
                {isId ? "Acuan terbaik untuk jadwal promo & posting" : "Best windows to schedule promos & posts"}
              </p>
            </div>
            <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                className="grid min-w-[420px] gap-1.5"
                style={{ gridTemplateColumns: "36px repeat(8, minmax(0, 1fr))" }}
              >
                <div />
                {hourBlocks.map((h) => (
                  <div key={h} className="text-center font-mono text-[11px] text-[#8894B0] dark:text-[#71717A]">
                    {String(h).padStart(2, "0")}h
                  </div>
                ))}
                {dayNames.map((day, r) => (
                  <React.Fragment key={day}>
                    <div className="flex items-center text-[11px] font-bold text-[#5A6785] dark:text-[#A1A1AA]">
                      {day}
                    </div>
                    {stats.heatmap[r].map((c, bi) => {
                      const ratio = c / maxHeat;
                      const cls =
                        c === 0
                          ? "bg-[#EFF2F8] text-transparent dark:bg-[#18181E]"
                          : ratio > 0.78
                            ? "bg-[#FFD24A] text-[#10204A]"
                            : ratio > 0.5
                              ? "bg-[#2563EB] text-white dark:bg-[#3B82F6]"
                              : ratio > 0.25
                                ? "bg-[#93C5FD] text-[#10204A] dark:bg-[#1D4ED8] dark:text-white"
                                : "bg-[#DBEAFE] text-[#10204A] dark:bg-[#1E3A5F] dark:text-[#93C5FD]";
                      return (
                        <div
                          key={`${r}-${bi}`}
                          title={`${day} ${String(hourBlocks[bi]).padStart(2, "0")}:00–${String(hourBlocks[bi] + 3).padStart(2, "0")}:00 WIB — ${c} order`}
                          className={`flex h-7 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${cls}`}
                        >
                          {c > 0 ? c : ""}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ===================== SUB-TAB 3: TRANSAKSI ===================== */
        <div className="space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8894B0]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isId ? "Cari Order ID, email, atau key…" : "Search Order ID, email, or key…"}
                className="h-10 w-full rounded-full border border-[var(--band-border)] bg-white pl-10 pr-4 text-xs outline-none focus:border-[#1557E6] dark:border-white/10 dark:bg-[#111115] dark:focus:border-[#FFD24A]"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto text-xs font-bold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {(
                [
                  ["all", isId ? "Semua" : "All"],
                  ["paid", isId ? "Lunas" : "Paid"],
                  ["pending", "Pending"],
                  ["other", isId ? "Lainnya" : "Other"],
                ] as const
              ).map(([st, lbl]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 transition ${
                    statusFilter === st
                      ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                      : "border border-[var(--band-border)] bg-white text-[#5A6785] dark:border-white/10 dark:bg-[#111115] dark:text-[#A1A1AA]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Hairline Table */}
          <div className="hidden overflow-hidden rounded-[28px] border border-[var(--band-border)] bg-white md:block dark:border-white/[0.09] dark:bg-[#111115]">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--band-border)] text-[11px] font-bold uppercase tracking-wider text-[#8894B0] dark:border-white/[0.08] dark:text-[#71717A]">
                  <th className="px-6 py-3.5">Order</th>
                  <th className="px-4 py-3.5">{isId ? "Pembeli" : "Customer"}</th>
                  <th className="px-4 py-3.5">{isId ? "Metode" : "Method"}</th>
                  <th className="px-4 py-3.5">{profitMode === "net" ? (isId ? "Terima Bersih" : "Est. Net") : "Gross"}</th>
                  <th className="px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--band-border)] dark:divide-white/[0.06]">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-[#8894B0] dark:text-[#71717A]">
                      {isId ? "Tidak ada transaksi yang cocok." : "No matching orders."}
                    </td>
                  </tr>
                ) : (
                  filteredOrders.slice(0, 120).map((o) => {
                    const sb = statusBadge(o.status, isId);
                    return (
                      <tr
                        key={o.orderId}
                        onClick={() => setSelectedOrder(o)}
                        className="cursor-pointer transition hover:bg-[#F6F7FB] dark:hover:bg-white/[0.03]"
                      >
                        <td className="px-6 py-3.5 font-mono font-bold">{o.orderId}</td>
                        <td className="px-4 py-3.5">
                          <div className="font-bold">{o.customerName || "-"}</div>
                          <div className="text-[11px] text-[#8894B0] dark:text-[#71717A]">{o.email}</div>
                        </td>
                        <td className="px-4 py-3.5">{o.paymentLabel}</td>
                        <td className="px-4 py-3.5 font-bold tabular-nums">{displayAmount(o)}</td>
                        <td className="px-6 py-3.5 text-right">
                          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${sb.cls}`}>
                            {sb.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (zero horizontal scroll!) */}
          <div className="space-y-2.5 md:hidden">
            {filteredOrders.length === 0 ? (
              <div className="rounded-[24px] border border-[var(--band-border)] bg-white p-8 text-center text-xs text-[#8894B0] dark:border-white/10 dark:bg-[#111115]">
                {isId ? "Tidak ada transaksi yang cocok." : "No matching orders."}
              </div>
            ) : (
              filteredOrders.slice(0, 60).map((o) => {
                const sb = statusBadge(o.status, isId);
                return (
                  <button
                    key={o.orderId}
                    type="button"
                    onClick={() => setSelectedOrder(o)}
                    className="w-full cursor-pointer space-y-2.5 rounded-[22px] border border-[var(--band-border)] bg-white p-4 text-left dark:border-white/[0.09] dark:bg-[#111115]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold">{o.customerName || o.email}</div>
                        <div className="truncate font-mono text-[11px] text-[#8894B0] dark:text-[#71717A]">
                          {o.orderId}
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${sb.cls}`}>
                        {sb.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--band-border)] pt-2 text-xs dark:border-white/[0.08]">
                      <span className="text-[#5A6785] dark:text-[#A1A1AA]">
                        {o.paymentLabel} · {fmtCompactTime(getEffectiveTs(o), lang)}
                      </span>
                      <strong className="text-sm font-black tabular-nums">{displayAmount(o)}</strong>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* BOTTOM SHEET / MODAL: FILTER & ATUR */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[28px] border-t border-[var(--band-border)] bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-[28px] sm:border dark:border-white/15 dark:bg-[#111115]">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-base font-extrabold">
                {isId ? "Filter & Pengaturan" : "Filters & Settings"}
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#EFF2F8] dark:bg-[#1B1B22]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <div className="mb-2 font-bold text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Mode Tampilan" : "Display Mode"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(["net", "gross"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setProfitMode(m)}
                      className={`cursor-pointer rounded-full py-2.5 font-bold transition ${
                        profitMode === m
                          ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                          : "border border-[var(--band-border)] dark:border-white/10"
                      }`}
                    >
                      {m === "net" ? (isId ? "Est. Bersih" : "Est. Net") : isId ? "Kotor" : "Gross"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 font-bold text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Kanal Pembayaran" : "Channel"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["all", "midtrans", "kofi"] as const).map((pv) => (
                    <button
                      key={pv}
                      type="button"
                      onClick={() => setProvider(pv)}
                      className={`cursor-pointer rounded-full py-2 font-bold transition ${
                        provider === pv
                          ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                          : "border border-[var(--band-border)] dark:border-white/10"
                      }`}
                    >
                      {pv === "all" ? (isId ? "Semua" : "All") : pv === "midtrans" ? "Midtrans" : "Ko-fi"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-bold text-[#5A6785] dark:text-[#A1A1AA]">
                  {isId ? "Kurs USD → IDR" : "USD → IDR Rate"}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={fxRateRaw}
                  onChange={(e) => updateFx(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[var(--band-border)] bg-[#F6F7FB] px-3.5 font-mono font-bold outline-none dark:border-white/10 dark:bg-[#09090B]"
                />
              </div>

              <div className="space-y-3 rounded-2xl bg-[#F6F7FB] p-4 dark:bg-[#18181F]">
                <div className="flex items-center justify-between">
                  <span className="font-bold">{isId ? "Fee Gateway Aktual" : "Gateway Fees"}</span>
                  <button
                    type="button"
                    onClick={resetFees}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#1557E6] dark:text-[#FFD24A]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <label>
                    <span className="mb-1 block text-[11px] text-[#5A6785] dark:text-[#A1A1AA]">VA (Rp)</span>
                    <input
                      type="number"
                      min={0}
                      value={fees.vaFeeIdr}
                      onChange={(e) => updateFee({ vaFeeIdr: Math.max(0, Number(e.target.value) || 0) })}
                      className="h-9 w-full rounded-xl border border-[var(--band-border)] bg-white px-2.5 font-mono font-bold outline-none dark:border-white/10 dark:bg-[#09090B]"
                    />
                  </label>
                  <label>
                    <span className="mb-1 block text-[11px] text-[#5A6785] dark:text-[#A1A1AA]">QRIS/ewallet (%)</span>
                    <input
                      type="number"
                      min={0}
                      step={0.1}
                      value={fees.midtransOtherPct}
                      onChange={(e) => updateFee({ midtransOtherPct: Math.max(0, Number(e.target.value) || 0) })}
                      className="h-9 w-full rounded-xl border border-[var(--band-border)] bg-white px-2.5 font-mono font-bold outline-none dark:border-white/10 dark:bg-[#09090B]"
                    />
                  </label>
                  <label>
                    <span className="mb-1 block text-[11px] text-[#5A6785] dark:text-[#A1A1AA]">Ko-fi (%)</span>
                    <input
                      type="number"
                      min={0}
                      step={0.5}
                      value={fees.kofiPct}
                      onChange={(e) => updateFee({ kofiPct: Math.max(0, Number(e.target.value) || 0) })}
                      className="h-9 w-full rounded-xl border border-[var(--band-border)] bg-white px-2.5 font-mono font-bold outline-none dark:border-white/10 dark:bg-[#09090B]"
                    />
                  </label>
                  <label>
                    <span className="mb-1 block text-[11px] text-[#5A6785] dark:text-[#A1A1AA]">Ko-fi fixed (¢)</span>
                    <input
                      type="number"
                      min={0}
                      value={fees.kofiFixedCents}
                      onChange={(e) => updateFee({ kofiFixedCents: Math.max(0, Number(e.target.value) || 0) })}
                      className="h-9 w-full rounded-xl border border-[var(--band-border)] bg-white px-2.5 font-mono font-bold outline-none dark:border-white/10 dark:bg-[#09090B]"
                    />
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleExportCsv();
                  setSettingsOpen(false);
                }}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10204A] font-bold text-white dark:bg-white dark:text-[#09090B]"
              >
                <Download className="h-4 w-4" />
                {isId ? "Export CSV Transaksi" : "Export Orders CSV"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET / MODAL: ORDER DETAIL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[28px] border-t border-[var(--band-border)] bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-[28px] sm:border dark:border-white/15 dark:bg-[#111115]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8894B0]">
                  {isId ? "Detail Order" : "Order Details"}
                </div>
                <h3 className="truncate font-mono text-sm font-black">{selectedOrder.orderId}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EFF2F8] dark:bg-[#1B1B22]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="rounded-2xl bg-[#FFD24A] p-4 text-[#10204A]">
                <div className="text-[11px] font-bold uppercase opacity-75">
                  {selectedOrder.paymentLabel} · {fmtCompactTime(getEffectiveTs(selectedOrder), lang)}
                </div>
                <div className="font-display mt-1 text-2xl font-black tabular-nums">
                  {displayAmount(selectedOrder)}
                </div>
                <div className="mt-1 text-xs font-semibold opacity-75">
                  {selectedOrder.customerName || "-"} · {selectedOrder.email}
                </div>
              </div>

              {selectedOrder.status === "paid" && (
                <div className="space-y-2 rounded-2xl border border-[var(--band-border)] p-4 dark:border-white/10">
                  <div className="flex justify-between">
                    <span className="text-[#5A6785] dark:text-[#A1A1AA]">Gross</span>
                    <strong className="tabular-nums">{fmtOrderGross(selectedOrder)}</strong>
                  </div>
                  <div className="flex justify-between text-rose-600 dark:text-rose-400">
                    <span>{isId ? "Fee gateway" : "Gateway fee"}</span>
                    <strong className="tabular-nums">
                      -{selectedOrder.currency === "USD"
                        ? fmtUsd(calcFeeUsdCents(selectedOrder, fees))
                        : fmtIdr(calcFeeIdr(selectedOrder, fx, fees))}
                    </strong>
                  </div>
                  <div className="flex justify-between border-t border-[var(--band-border)] pt-2 text-sm dark:border-white/10">
                    <strong>{isId ? "Terima Bersih" : "Est. Net"}</strong>
                    <strong className="tabular-nums text-emerald-600 dark:text-emerald-400">
                      {selectedOrder.currency === "USD"
                        ? fmtUsd(Math.max(0, selectedOrder.amountRaw - calcFeeUsdCents(selectedOrder, fees)))
                        : fmtIdr(calcNetIdr(selectedOrder, fx, fees))}
                    </strong>
                  </div>
                </div>
              )}

              {selectedOrder.licenseKey && (
                <div className="rounded-2xl bg-[#F6F7FB] p-4 dark:bg-[#18181F]">
                  <div className="text-[11px] font-bold uppercase text-[#8894B0]">License Key</div>
                  <div className="mt-1 break-all font-mono text-sm font-black">
                    {selectedOrder.licenseKey}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(selectedOrder.licenseKey!, "key")}
                    className="mt-3 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#10204A] font-bold text-white dark:bg-white dark:text-[#09090B]"
                  >
                    {copiedTag === "key" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        {isId ? "Tersalin" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {isId ? "Salin License Key" : "Copy License Key"}
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
