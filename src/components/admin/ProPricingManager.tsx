"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Globe,
  Link2,
  Loader2,
  Percent,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { KOFI_CHECKOUT_ENABLED } from "@/lib/paymentChannels";
import { getSupabaseClient } from "@/lib/supabase";

type DiscountType = "fixed_price" | "percent";
type ChannelTab = "midtrans" | "kofi";

interface AdminPricingData {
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

interface AdminStats {
  paidCount: number;
  paidRevenueIdr: number;
  pendingCount: number;
  midtransPaidCount: number;
  midtransRevenueIdr: number;
  midtransPendingCount: number;
  kofiPaidCount: number;
  kofiRevenueUsdCents: number;
  statsResetAt?: number | null;
}

interface AdminPricingResponse {
  ok: boolean;
  message?: string;
  pricing?: AdminPricingData;
  midtrans?: {
    configured: boolean;
    isSandbox: boolean;
    emailConfigured: boolean;
  };
  kofi?: {
    enabled?: boolean;
    configured: boolean;
    webhookUrl: string;
  };
  stats?: AdminStats;
}

function formatIdr(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

function formatResetTimestamp(unixSecs: number): string {
  return new Date(unixSecs * 1000).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function unixToLocalInput(unixSecs: number | null): string {
  if (!unixSecs) return "";
  const d = new Date(unixSecs * 1000);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function localInputToUnix(value: string): number | null {
  if (!value.trim()) return null;
  const ms = new Date(value).getTime();
  if (!Number.isFinite(ms) || ms <= 0) return null;
  return Math.floor(ms / 1000);
}

function extractKofiItemCodeClient(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    const host = u.hostname.toLowerCase();
    if (host !== "ko-fi.com" && host !== "www.ko-fi.com") return null;
    const m = u.pathname.match(/^\/s\/([a-zA-Z0-9_-]{4,40})(?:\/|$)/i);
    return m ? m[1].toLowerCase() : null;
  } catch {
    return null;
  }
}

function extractKofiDiscountCodeClient(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    const host = u.hostname.toLowerCase();
    if (host !== "ko-fi.com" && host !== "www.ko-fi.com") return null;
    const m = u.pathname.match(/^\/[^/]+\/link\/([a-zA-Z0-9_-]{2,64})(?:\/|$)/i);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

function isValidKofiUrlClient(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    return host === "ko-fi.com" || host === "www.ko-fi.com";
  } catch {
    return false;
  }
}

function roundUsd(value: number): number {
  return Math.round(value * 100) / 100;
}

const BASE_PRICE_PRESETS = [39_000, 49_000, 59_000, 65_000];
const PERCENT_PRESETS = [10, 15, 20, 25, 30, 50];
const LABEL_PRESETS = ["Launch Promo", "Early Bird", "Flash Sale", "Year-End Sale"];
const KOFI_BASE_PRESETS = [2.99, 3.99, 4.99, 5.99];
const KOFI_PROMO_PRESETS = [1.99, 2.49, 2.99, 3.49];

export function ProPricingManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statsBusy, setStatsBusy] = useState(false);
  const [confirmResetStats, setConfirmResetStats] = useState(false);
  const [statsNotice, setStatsNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [channelTab, setChannelTab] = useState<ChannelTab>(
    KOFI_CHECKOUT_ENABLED ? "kofi" : "midtrans"
  );
  const [previewChannel, setPreviewChannel] = useState<ChannelTab>(
    KOFI_CHECKOUT_ENABLED ? "kofi" : "midtrans"
  );
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  const [savedPricing, setSavedPricing] = useState<AdminPricingData | null>(null);
  const [midtransInfo, setMidtransInfo] = useState<{
    configured: boolean;
    isSandbox: boolean;
    emailConfigured: boolean;
  } | null>(null);
  const [kofiInfo, setKofiInfo] = useState<{
    enabled?: boolean;
    configured: boolean;
    webhookUrl: string;
  } | null>(null);
  const [stats, setStats] = useState<AdminStats>({
    paidCount: 0,
    paidRevenueIdr: 0,
    pendingCount: 0,
    midtransPaidCount: 0,
    midtransRevenueIdr: 0,
    midtransPendingCount: 0,
    kofiPaidCount: 0,
    kofiRevenueUsdCents: 0,
    statsResetAt: null,
  });

  // Midtrans (IDR) form state
  const [basePriceInput, setBasePriceInput] = useState("49000");
  const [promoEnabled, setPromoEnabled] = useState(true);
  const [discountType, setDiscountType] = useState<DiscountType>("fixed_price");
  const [promoPriceInput, setPromoPriceInput] = useState("39000");
  const [discountPercentInput, setDiscountPercentInput] = useState("20");
  const [promoLabel, setPromoLabel] = useState("Launch Promo");
  const [startsAtInput, setStartsAtInput] = useState("");
  const [endsAtInput, setEndsAtInput] = useState("");

  // Ko-fi (Global USD) form state
  const [kofiUrlInput, setKofiUrlInput] = useState("https://ko-fi.com/s/06637f73c1");
  const [kofiItemCodeInput, setKofiItemCodeInput] = useState("06637f73c1");
  const [kofiBaseUsdInput, setKofiBaseUsdInput] = useState("3.99");
  const [kofiPromoEnabled, setKofiPromoEnabled] = useState(false);
  const [kofiPromoUrlInput, setKofiPromoUrlInput] = useState("");
  const [kofiPromoUsdInput, setKofiPromoUsdInput] = useState("2.99");
  const [kofiPromoLabel, setKofiPromoLabel] = useState("Launch Promo");
  const [kofiStartsAtInput, setKofiStartsAtInput] = useState("");
  const [kofiEndsAtInput, setKofiEndsAtInput] = useState("");

  const applyFromServer = useCallback((p: AdminPricingData) => {
    setSavedPricing(p);
    // Midtrans
    setBasePriceInput(String(p.basePriceIdr));
    setPromoEnabled(p.promoEnabled);
    setDiscountType(p.discountType);
    setPromoPriceInput(String(p.promoPriceIdr ?? Math.max(1000, p.basePriceIdr - 10_000)));
    setDiscountPercentInput(String(p.discountPercent ?? 20));
    setPromoLabel(p.promoLabel ?? "");
    setStartsAtInput(unixToLocalInput(p.promoStartsAt));
    setEndsAtInput(unixToLocalInput(p.promoEndsAt));
    // Ko-fi
    setKofiUrlInput(p.kofiUrl || "https://ko-fi.com/s/06637f73c1");
    setKofiItemCodeInput(p.kofiItemCode || "06637f73c1");
    setKofiBaseUsdInput(p.kofiBasePriceUsd.toFixed(2));
    setKofiPromoEnabled(Boolean(p.kofiPromoEnabled));
    setKofiPromoUrlInput(p.kofiPromoUrl ?? "");
    setKofiPromoUsdInput(
      p.kofiPromoPriceUsd != null
        ? p.kofiPromoPriceUsd.toFixed(2)
        : Math.max(0.99, roundUsd(p.kofiBasePriceUsd - 1)).toFixed(2)
    );
    setKofiPromoLabel(p.kofiPromoLabel ?? p.promoLabel ?? "");
    setKofiStartsAtInput(unixToLocalInput(p.kofiPromoStartsAt));
    setKofiEndsAtInput(unixToLocalInput(p.kofiPromoEndsAt));
  }, []);

  const fetchPricing = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const supabase = getSupabaseClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) {
        setLoadError("Sesi admin tidak ditemukan. Silakan login ulang.");
        return;
      }

      const res = await fetch("/api/admin/pricing", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = (await res.json().catch(() => null)) as AdminPricingResponse | null;
      if (!res.ok || !data?.ok || !data.pricing) {
        setLoadError(
          data?.message ||
            "Gagal memuat pengaturan harga dari Cloudflare D1. Pastikan wizzly-web sudah di-deploy."
        );
        return;
      }

      applyFromServer(data.pricing);
      if (data.midtrans) setMidtransInfo(data.midtrans);
      if (data.kofi) setKofiInfo(data.kofi);
      if (data.stats) setStats(data.stats);
    } catch {
      setLoadError(
        "Endpoint /api/admin/pricing belum dapat dijangkau (normal jika berjalan di next dev lokal tanpa Cloudflare Pages Functions)."
      );
    } finally {
      setLoading(false);
    }
  }, [applyFromServer]);

  useEffect(() => {
    void fetchPricing();
  }, [fetchPricing]);

  // Auto-extract Ko-fi Item Code whenever main product URL changes to a valid /s/<code> URL
  const handleKofiUrlChange = (val: string) => {
    setKofiUrlInput(val);
    const extracted = extractKofiItemCodeClient(val);
    if (extracted) {
      setKofiItemCodeInput(extracted);
    }
  };

  // Live preview: Midtrans IDR
  const parsedBase = Math.round(Number(basePriceInput) || 0);
  const parsedPromoPrice = Math.round(Number(promoPriceInput) || 0);
  const parsedPercent = Math.round(Number(discountPercentInput) || 0);
  const parsedStarts = localInputToUnix(startsAtInput);
  const parsedEnds = localInputToUnix(endsAtInput);
  const nowSecs = Math.floor(Date.now() / 1000);
  const withinWindow =
    (!parsedStarts || nowSecs >= parsedStarts) && (!parsedEnds || nowSecs < parsedEnds);

  let previewFinalIdr = parsedBase >= 1000 ? parsedBase : 0;
  if (promoEnabled && parsedBase >= 1000 && withinWindow) {
    if (discountType === "percent" && parsedPercent >= 1 && parsedPercent <= 90) {
      previewFinalIdr = Math.max(1000, Math.round((parsedBase * (100 - parsedPercent)) / 100));
    } else if (
      discountType === "fixed_price" &&
      parsedPromoPrice >= 1000 &&
      parsedPromoPrice < parsedBase
    ) {
      previewFinalIdr = parsedPromoPrice;
    }
  }
  const previewSavingsIdr = Math.max(0, parsedBase - previewFinalIdr);
  const previewPromoActiveIdr = previewSavingsIdr > 0;
  const previewEffectivePctIdr = previewPromoActiveIdr
    ? Math.max(1, Math.round((previewSavingsIdr / parsedBase) * 100))
    : 0;

  const idrScheduleStatus =
    promoEnabled && parsedStarts && nowSecs < parsedStarts
      ? "scheduled"
      : promoEnabled && parsedEnds && nowSecs >= parsedEnds
        ? "expired"
        : promoEnabled
          ? "live"
          : "off";

  // Live preview: Ko-fi USD
  const parsedKofiBaseUsd = roundUsd(Number(kofiBaseUsdInput) || 0);
  const parsedKofiPromoUsd =
    kofiPromoUsdInput.trim() === "" ? null : roundUsd(Number(kofiPromoUsdInput) || 0);
  const parsedKofiStarts = localInputToUnix(kofiStartsAtInput);
  const parsedKofiEnds = localInputToUnix(kofiEndsAtInput);
  const withinKofiWindow =
    (!parsedKofiStarts || nowSecs >= parsedKofiStarts) &&
    (!parsedKofiEnds || nowSecs < parsedKofiEnds);

  const hasValidKofiDiscount =
    parsedKofiPromoUsd !== null &&
    parsedKofiPromoUsd >= 0.5 &&
    parsedKofiPromoUsd < parsedKofiBaseUsd;
  const trimmedKofiPromoUrl = kofiPromoUrlInput.trim();
  const previewKofiPromoActive =
    kofiPromoEnabled && withinKofiWindow && (hasValidKofiDiscount || Boolean(trimmedKofiPromoUrl));
  const previewKofiFinalUsd =
    previewKofiPromoActive && hasValidKofiDiscount && parsedKofiPromoUsd !== null
      ? parsedKofiPromoUsd
      : parsedKofiBaseUsd;
  const previewKofiSavingsUsd = roundUsd(Math.max(0, parsedKofiBaseUsd - previewKofiFinalUsd));
  const previewKofiPct =
    previewKofiSavingsUsd > 0 && parsedKofiBaseUsd > 0
      ? Math.max(1, Math.round((previewKofiSavingsUsd / parsedKofiBaseUsd) * 100))
      : 0;
  const previewKofiActiveUrl =
    previewKofiPromoActive && trimmedKofiPromoUrl ? trimmedKofiPromoUrl : kofiUrlInput.trim();

  const kofiScheduleStatus =
    kofiPromoEnabled && parsedKofiStarts && nowSecs < parsedKofiStarts
      ? "scheduled"
      : kofiPromoEnabled && parsedKofiEnds && nowSecs >= parsedKofiEnds
        ? "expired"
        : kofiPromoEnabled
          ? "live"
          : "off";

  const mainUrlExtractedCode = extractKofiItemCodeClient(kofiUrlInput);
  const mainUrlLooksLikeDiscount = extractKofiDiscountCodeClient(kofiUrlInput);
  const promoUrlDiscountCode = extractKofiDiscountCodeClient(kofiPromoUrlInput);

  const setKofiUntilDec31 = () => {
    const year = new Date().getFullYear();
    setKofiEndsAtInput(`${year}-12-31T23:59`);
  };

  const syncKofiScheduleWithMidtrans = () => {
    setKofiStartsAtInput(startsAtInput);
    setKofiEndsAtInput(endsAtInput);
  };

  const handleCopyWebhook = () => {
    const url = kofiInfo?.webhookUrl || "https://wizzly.web.id/api/kofi-webhook";
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 1800);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    // Midtrans validations
    if (parsedBase < 1000 || parsedBase > 10_000_000) {
      setChannelTab("midtrans");
      setStatusMsg({
        type: "err",
        text: "Harga normal IDR harus antara Rp 1.000 sampai Rp 10.000.000.",
      });
      return;
    }
    if (promoEnabled && discountType === "fixed_price") {
      if (parsedPromoPrice < 1000 || parsedPromoPrice >= parsedBase) {
        setChannelTab("midtrans");
        setStatusMsg({
          type: "err",
          text: "Harga promo IDR harus minimal Rp 1.000 dan lebih rendah dari harga normal.",
        });
        return;
      }
    }
    if (promoEnabled && discountType === "percent") {
      if (parsedPercent < 1 || parsedPercent > 90) {
        setChannelTab("midtrans");
        setStatusMsg({
          type: "err",
          text: "Persentase diskon harus antara 1% sampai 90%.",
        });
        return;
      }
    }
    if (parsedStarts && parsedEnds && parsedEnds <= parsedStarts) {
      setChannelTab("midtrans");
      setStatusMsg({
        type: "err",
        text: "Waktu berakhir promo Midtrans harus lebih lambat dari waktu mulai.",
      });
      return;
    }

    // Ko-fi validations
    if (!isValidKofiUrlClient(kofiUrlInput)) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Link produk utama Ko-fi harus berupa URL https://ko-fi.com/... yang valid.",
      });
      return;
    }
    const cleanItemCode = kofiItemCodeInput.trim().toLowerCase();
    if (!/^[a-z0-9_-]{4,40}$/i.test(cleanItemCode)) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Item Code Ko-fi untuk webhook tidak valid (contoh: 06637f73c1).",
      });
      return;
    }
    if (!Number.isFinite(parsedKofiBaseUsd) || parsedKofiBaseUsd < 0.5 || parsedKofiBaseUsd > 500) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Harga normal Ko-fi harus antara $0.50 sampai $500.00 USD.",
      });
      return;
    }
    if (trimmedKofiPromoUrl && !isValidKofiUrlClient(trimmedKofiPromoUrl)) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Link diskon Ko-fi harus berupa URL https://ko-fi.com/... yang valid.",
      });
      return;
    }
    if (
      kofiPromoEnabled &&
      parsedKofiPromoUsd !== null &&
      (parsedKofiPromoUsd < 0.5 || parsedKofiPromoUsd >= parsedKofiBaseUsd)
    ) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Harga promo Ko-fi harus minimal $0.50 dan lebih rendah dari harga normal USD.",
      });
      return;
    }
    if (parsedKofiStarts && parsedKofiEnds && parsedKofiEnds <= parsedKofiStarts) {
      setChannelTab("kofi");
      setStatusMsg({
        type: "err",
        text: "Waktu berakhir promo Ko-fi harus lebih lambat dari waktu mulai.",
      });
      return;
    }

    setSaving(true);
    try {
      const supabase = getSupabaseClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) {
        setStatusMsg({ type: "err", text: "Sesi admin berakhir. Silakan login ulang." });
        return;
      }

      const res = await fetch("/api/admin/pricing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          basePriceIdr: parsedBase,
          promoEnabled,
          discountType,
          promoPriceIdr: parsedPromoPrice >= 1000 ? parsedPromoPrice : null,
          discountPercent: parsedPercent >= 1 && parsedPercent <= 90 ? parsedPercent : null,
          promoLabel: promoLabel.trim() || null,
          promoStartsAt: parsedStarts,
          promoEndsAt: parsedEnds,
          kofiUrl: kofiUrlInput.trim(),
          kofiItemCode: cleanItemCode,
          kofiBasePriceUsd: parsedKofiBaseUsd,
          kofiPromoEnabled,
          kofiPromoUrl: trimmedKofiPromoUrl || null,
          kofiPromoPriceUsd: parsedKofiPromoUsd,
          kofiPromoLabel: kofiPromoLabel.trim() || null,
          kofiPromoStartsAt: parsedKofiStarts,
          kofiPromoEndsAt: parsedKofiEnds,
        }),
      });
      const data = (await res.json().catch(() => null)) as AdminPricingResponse | null;
      if (!res.ok || !data?.ok || !data.pricing) {
        setStatusMsg({
          type: "err",
          text: data?.message || "Gagal menyimpan konfigurasi harga ke Cloudflare D1.",
        });
        return;
      }

      applyFromServer(data.pricing);
      if (data.midtrans) setMidtransInfo(data.midtrans);
      if (data.kofi) setKofiInfo(data.kofi);
      if (data.stats) setStats(data.stats);

      setStatusMsg({
        type: "ok",
        text: `Tersimpan & sinkron! Live di /pro: Midtrans ${formatIdr(
          data.pricing.finalPriceIdr
        )} · Ko-fi ${formatUsd(data.pricing.kofiFinalPriceUsd)} USD (Webhook Item Code: ${
          data.pricing.kofiItemCode
        }).`,
      });
    } catch {
      setStatusMsg({
        type: "err",
        text: "Gagal terhubung ke /api/admin/pricing.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (savedPricing) {
      applyFromServer(savedPricing);
    }
    setStatusMsg(null);
  };

  const handleStatsAction = async (action: "reset_stats" | "restore_stats") => {
    setStatsBusy(true);
    setStatsNotice(null);
    try {
      const supabase = getSupabaseClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) {
        setStatsNotice({ type: "err", text: "Sesi admin berakhir. Silakan login ulang." });
        return;
      }

      const res = await fetch("/api/admin/pricing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action }),
      });
      const data = (await res.json().catch(() => null)) as AdminPricingResponse | null;
      if (!res.ok || !data?.ok || !data.stats) {
        setStatsNotice({
          type: "err",
          text: data?.message || "Gagal memperbarui hitungan omzet di Cloudflare D1.",
        });
        return;
      }

      setStats(data.stats);
      if (data.midtrans) setMidtransInfo(data.midtrans);
      if (data.kofi) setKofiInfo(data.kofi);
      setConfirmResetStats(false);

      setStatsNotice({
        type: "ok",
        text:
          action === "reset_stats"
            ? "Omzet berhasil di-soft reset ke 0. Riwayat order & Find My License tetap tersimpan aman."
            : "Menampilkan kembali total omzet keseluruhan (all-time).",
      });
    } catch {
      setStatsNotice({
        type: "err",
        text: "Gagal terhubung ke /api/admin/pricing.",
      });
    } finally {
      setStatsBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="surface-card flex items-center justify-center gap-2 rounded-[28px] p-10 text-xs text-[#5A6785] dark:text-[#A1A1AA]">
        <Loader2 className="h-4 w-4 animate-spin text-[#1557E6] dark:text-[#FFD24A]" />
        Memuat konfigurasi harga Midtrans &amp; Ko-fi dari Cloudflare D1...
      </div>
    );
  }

  const kofiRevenueUsd = stats.kofiRevenueUsdCents / 100;
  const kofiActive = KOFI_CHECKOUT_ENABLED && kofiInfo?.enabled !== false;

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards (Midtrans + Ko-fi cleanly separated) */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        <div className="surface-card rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
              Live Indonesia (IDR)
            </span>
            {savedPricing?.promoActive && (
              <span className="rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-rose-700 dark:text-rose-300">
                -{savedPricing.effectiveDiscountPercent}%
              </span>
            )}
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-[#10204A] dark:text-white">
            {formatIdr(savedPricing?.finalPriceIdr ?? previewFinalIdr)}
          </div>
          <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
            {savedPricing?.promoActive
              ? `Normal ${formatIdr(savedPricing.basePriceIdr)}`
              : "Harga normal aktif"}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
              Live Global (Ko-fi)
            </span>
            {!kofiActive ? (
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-800 dark:text-amber-300">
                NONAKTIF
              </span>
            ) : (
              savedPricing?.kofiPromoActive && (
                <span className="rounded-full bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#1557E6] dark:text-[#FFD24A]">
                  {savedPricing.kofiEffectiveDiscountPercent > 0
                    ? `-${savedPricing.kofiEffectiveDiscountPercent}%`
                    : "PROMO"}
                </span>
              )
            )}
          </div>
          <div className="mt-1.5 font-mono text-xl font-bold text-[#10204A] dark:text-white">
            {formatUsd(savedPricing?.kofiFinalPriceUsd ?? previewKofiFinalUsd)}{" "}
            <span className="text-xs font-medium text-[#64748B] dark:text-[#8E8E99]">USD</span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-[#64748B] dark:text-[#8E8E99]">
            Code: <span className="font-mono text-[#334155] dark:text-[#E4E4E7]">{savedPricing?.kofiItemCode ?? kofiItemCodeInput}</span>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Omzet Midtrans (IDR)
          </span>
          <div className="mt-1.5 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">
            {formatIdr(stats.midtransRevenueIdr)}
          </div>
          <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
            {stats.midtransPaidCount} berhasil · {stats.midtransPendingCount} pending
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Omzet Ko-fi (USD)
          </span>
          <div className="mt-1.5 font-mono text-xl font-bold text-[#1557E6] dark:text-[#FFD24A]">
            {formatUsd(kofiRevenueUsd)}{" "}
            <span className="text-xs font-medium text-[#64748B] dark:text-[#8E8E99]">USD</span>
          </div>
          <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
            {stats.kofiPaidCount} order berhasil
          </div>
        </div>
      </div>

      {/* Soft Reset Omzet Control Bar */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs">
        <div className="flex min-w-0 items-center gap-2 text-[#5A6785] dark:text-[#A1A1AA]">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              stats.statsResetAt ? "bg-[#31C8FF]" : "bg-[#38D996]"
            }`}
          />
          <span className="leading-relaxed">
            {stats.statsResetAt ? (
              <>
                Soft reset aktif · Omzet dihitung sejak{" "}
                <strong className="font-mono text-[#10204A] dark:text-[#FAFAFA]">
                  {formatResetTimestamp(stats.statsResetAt)}
                </strong>{" "}
                <span className="text-[#64748B] dark:text-[#8E8E99]">(riwayat order &amp; recovery key tetap aman)</span>
              </>
            ) : (
              <>
                Menampilkan omzet <strong className="text-[#10204A] dark:text-[#FAFAFA]">all-time</strong> Midtrans &amp; Ko-fi.{" "}
                <span className="text-[#64748B] dark:text-[#8E8E99]">Soft reset tidak menghapus data order.</span>
              </>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {confirmResetStats ? (
            <>
              <span className="text-[11px] font-medium text-amber-800 dark:text-amber-200">
                Reset omzet ke 0 sekarang?
              </span>
              <button
                type="button"
                disabled={statsBusy}
                onClick={() => void handleStatsAction("reset_stats")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/20 px-3 py-1.5 text-[11px] font-semibold text-amber-900 dark:text-amber-100 transition hover:bg-amber-500/30 disabled:opacity-50"
              >
                {statsBusy ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <RotateCcw className="h-3 w-3" />
                )}
                Ya, Reset ke 0
              </button>
              <button
                type="button"
                disabled={statsBusy}
                onClick={() => setConfirmResetStats(false)}
                className="rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-[11px] font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:text-[#10204A] dark:hover:text-white disabled:opacity-50"
              >
                Batal
              </button>
            </>
          ) : (
            <>
              {stats.statsResetAt && (
                <button
                  type="button"
                  disabled={statsBusy}
                  onClick={() => void handleStatsAction("restore_stats")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-[11px] font-medium text-[#334155] dark:text-[#E4E4E7] transition hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50 hover:text-[#10204A] dark:hover:text-white disabled:opacity-50"
                >
                  {statsBusy && <Loader2 className="h-3 w-3 animate-spin" />}
                  Tampilkan All-Time
                </button>
              )}
              <button
                type="button"
                disabled={statsBusy}
                onClick={() => {
                  setStatsNotice(null);
                  setConfirmResetStats(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-[11px] font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:border-amber-400/50 hover:text-amber-800 dark:hover:text-amber-200 disabled:opacity-50"
              >
                <RotateCcw className="h-3 w-3" />
                Reset Omzet ke 0
              </button>
            </>
          )}
        </div>
      </div>

      {statsNotice && (
        <div
          className={`flex items-start gap-2.5 rounded-2xl border p-3 text-xs ${
            statsNotice.type === "ok"
              ? "border-emerald-500/35 dark:border-emerald-400/35 bg-emerald-500/10 dark:bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {statsNotice.type === "ok" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{statsNotice.text}</span>
        </div>
      )}

      {loadError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{loadError}</span>
        </div>
      )}

      {/* Main 2-column Editor + Live Preview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Channel-Tabbed Editor Form */}
        <form
          onSubmit={handleSave}
          className="surface-card rounded-[28px] p-5 sm:p-6 lg:col-span-7"
        >
          {/* Channel Segmented Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--band-border)] dark:border-white/10 pb-4 sm:gap-3">
            <div className="grid w-full grid-cols-2 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-1 sm:inline-grid sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setChannelTab("kofi");
                  setPreviewChannel("kofi");
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3.5 ${
                  channelTab === "kofi"
                    ? "bg-[#1557E6] text-white shadow-sm"
                    : "text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                }`}
              >
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Ko-fi (USD)</span>
                {kofiPromoEnabled && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38D996]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setChannelTab("midtrans");
                  setPreviewChannel("midtrans");
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3.5 ${
                  channelTab === "midtrans"
                    ? "bg-[#1557E6] text-white shadow-sm"
                    : "text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                }`}
              >
                <CreditCard className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Midtrans (IDR)</span>
                {promoEnabled && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38D996]" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => void fetchPricing()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-2 text-[11px] font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50 hover:text-[#10204A] dark:hover:text-white"
            >
              <RefreshCw className="h-3 w-3" />
              Muat Ulang
            </button>
          </div>

          {/* ================= TAB: KO-FI (GLOBAL USD) ================= */}
          {channelTab === "kofi" && (
            <div className="mt-5 space-y-5">
              {!kofiActive && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="leading-relaxed">
                    <strong>Pembayaran Ko-fi sedang dinonaktifkan sementara.</strong> Tab Ko-fi
                    disembunyikan di halaman <code>/pro</code> dan webhook{" "}
                    <code>/api/kofi-webhook</code> ditolak (503). Konfigurasi di bawah, data omzet,
                    serta fitur <em>Find My License</em> untuk pembeli Ko-fi lama tetap aman.
                  </div>
                </div>
              )}

              {/* Main Ko-fi Shop URL */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="admin-kofi-url"
                    className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                  >
                    Link Produk Utama Ko-fi
                  </label>
                  {isValidKofiUrlClient(kofiUrlInput) && (
                    <a
                      href={kofiUrlInput.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1557E6] dark:text-[#FFD24A] hover:underline"
                    >
                      Buka Link
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="relative mt-1.5">
                  <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7B92BA]" />
                  <input
                    id="admin-kofi-url"
                    type="url"
                    value={kofiUrlInput}
                    onChange={(e) => handleKofiUrlChange(e.target.value)}
                    placeholder="https://ko-fi.com/s/06637f73c1"
                    className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2.5 pl-9 pr-3.5 font-mono text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                  />
                </div>

                {/* Smart feedback for main URL */}
                {mainUrlLooksLikeDiscount ? (
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                    <span className="flex items-start gap-1.5">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        Ini terlihat seperti <strong>Link Diskon Ko-fi</strong> (<code>/link/{mainUrlLooksLikeDiscount}</code>). Taruh di kolom <strong>Link Diskon Promo</strong> di bawah agar Item Code produk webhook tetap aman!
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setKofiPromoEnabled(true);
                        setKofiPromoUrlInput(kofiUrlInput.trim());
                        setKofiUrlInput(
                          savedPricing?.kofiUrl || "https://ko-fi.com/s/06637f73c1"
                        );
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-400/20 px-2.5 py-1 font-semibold text-amber-900 dark:text-amber-100 hover:bg-amber-400/30"
                    >
                      Pindahkan ke Link Diskon
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ) : mainUrlExtractedCode ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Item Code otomatis terdeteksi untuk Webhook:{" "}
                    <code className="rounded bg-emerald-500/12 dark:bg-emerald-500/15 px-1.5 py-0.5 font-mono font-bold">
                      {mainUrlExtractedCode}
                    </code>
                  </p>
                ) : (
                  <p className="mt-1.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                    Link halaman produk normal di Ko-fi Shop (format <code>https://ko-fi.com/s/&lt;kode&gt;</code>). Dipakai otomatis saat tidak ada promo atau setelah promo berakhir.
                  </p>
                )}
              </div>

              {/* Base Price USD + Item Code */}
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="admin-kofi-base-usd"
                    className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                  >
                    Harga Normal Ko-fi (USD)
                  </label>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[120px]">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#64748B] dark:text-[#8E8E99]">
                        $
                      </span>
                      <input
                        id="admin-kofi-base-usd"
                        type="number"
                        min={0.5}
                        max={500}
                        step={0.01}
                        value={kofiBaseUsdInput}
                        onChange={(e) => setKofiBaseUsdInput(e.target.value)}
                        className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2.5 pl-8 pr-3 font-mono text-sm text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {KOFI_BASE_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setKofiBaseUsdInput(preset.toFixed(2))}
                          className={`rounded-lg border px-2 py-1.5 font-mono text-[11px] transition ${
                            Math.abs(parsedKofiBaseUsd - preset) < 0.005
                              ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#1557E6] dark:text-[#FFD24A]"
                              : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:border-[#1557E6]/40 dark:hover:border-[#FFD24A]/40"
                          }`}
                        >
                          ${preset.toFixed(2)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="admin-kofi-code"
                    className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                  >
                    Item Code Webhook
                  </label>
                  <input
                    id="admin-kofi-code"
                    type="text"
                    value={kofiItemCodeInput}
                    onChange={(e) => setKofiItemCodeInput(e.target.value)}
                    placeholder="06637f73c1"
                    className="mt-1.5 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3.5 py-2.5 font-mono text-xs text-[#1557E6] dark:text-[#FFD24A] outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                  />
                  <p className="mt-1 text-[10px] text-[#64748B] dark:text-[#8E8E99]">
                    Tetap sama walau pakai link diskon <code>/link/...</code>
                  </p>
                </div>
              </div>

              {/* Ko-fi Promo & Discount Link Toggle */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB]/80 dark:bg-[#09090B]/80 px-4 py-3.5">
                <div>
                  <div className="text-xs font-semibold text-[#10204A] dark:text-white">
                    Aktifkan Diskon / Link Promo Ko-fi
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                    Pakai link diskon Ko-fi (mis. <code>/link/WIZZLAUNCH</code>) &amp; harga promo USD selama periode tertentu
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={kofiPromoEnabled}
                  onClick={() => setKofiPromoEnabled((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
                    kofiPromoEnabled ? "bg-[#1557E6]" : "bg-[#EFF2F8] dark:bg-[#1F1F28]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      kofiPromoEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {kofiPromoEnabled && (
                <div className="space-y-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B]/50 p-4">
                  {/* Ko-fi Discount Link */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="admin-kofi-promo-url"
                        className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                      >
                        Link Diskon Ko-fi (Opsional)
                      </label>
                      {trimmedKofiPromoUrl && isValidKofiUrlClient(trimmedKofiPromoUrl) && (
                        <a
                          href={trimmedKofiPromoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1557E6] dark:text-[#FFD24A] hover:underline"
                        >
                          Tes Link Diskon
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <input
                      id="admin-kofi-promo-url"
                      type="url"
                      value={kofiPromoUrlInput}
                      onChange={(e) => setKofiPromoUrlInput(e.target.value)}
                      placeholder="https://ko-fi.com/wizzlypro/link/WIZZLAUNCH"
                      className="mt-1.5 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3.5 py-2.5 font-mono text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                    />
                    {promoUrlDiscountCode ? (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#1557E6] dark:text-[#FFD24A]">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        Link Diskon terdeteksi (
                        <code className="font-mono font-bold">{promoUrlDiscountCode}</code>) ·
                        Webhook tetap menerima Item Code{" "}
                        <code className="font-mono font-bold">{kofiItemCodeInput}</code>.
                      </p>
                    ) : (
                      <p className="mt-1 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                        Kosongkan jika kamu langsung menurunkan harga pada produk utama Ko-fi tanpa link diskon terpisah.
                      </p>
                    )}
                  </div>

                  {/* Promo Price USD + Label */}
                  <div className="grid gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <label
                        htmlFor="admin-kofi-promo-usd"
                        className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                      >
                        Harga Promo Ko-fi (USD)
                      </label>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <div className="relative flex-1 min-w-[110px]">
                          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#64748B] dark:text-[#8E8E99]">
                            $
                          </span>
                          <input
                            id="admin-kofi-promo-usd"
                            type="number"
                            min={0.5}
                            max={500}
                            step={0.01}
                            value={kofiPromoUsdInput}
                            onChange={(e) => setKofiPromoUsdInput(e.target.value)}
                            className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2 pl-8 pr-3 font-mono text-sm text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {KOFI_PROMO_PRESETS.filter((p) => p < parsedKofiBaseUsd).map((preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setKofiPromoUsdInput(preset.toFixed(2))}
                              className={`rounded-lg border px-2 py-1.5 font-mono text-[11px] transition ${
                                parsedKofiPromoUsd !== null &&
                                Math.abs(parsedKofiPromoUsd - preset) < 0.005
                                  ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#1557E6] dark:text-[#FFD24A]"
                                  : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:border-[#1557E6]/40 dark:hover:border-[#FFD24A]/40"
                              }`}
                            >
                              ${preset.toFixed(2)}
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="mt-1 text-[10px] text-[#64748B] dark:text-[#8E8E99]">
                        Webhook otomatis menurunkan batas minimal pembayaran ke harga ini selama promo berlangsung.
                      </p>
                    </div>

                    <div className="sm:col-span-5">
                      <label
                        htmlFor="admin-kofi-promo-label"
                        className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                      >
                        Label Badge Promo
                      </label>
                      <input
                        id="admin-kofi-promo-label"
                        type="text"
                        maxLength={48}
                        value={kofiPromoLabel}
                        onChange={(e) => setKofiPromoLabel(e.target.value)}
                        placeholder="Launch Promo"
                        className="mt-1.5 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                      />
                    </div>
                  </div>

                  {/* Ko-fi Promo Schedule */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]">
                        <Calendar className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#FFD24A]" />
                        Jadwal Promo Ko-fi (Otomatis Kembali Normal)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={setKofiUntilDec31}
                          className="rounded-lg border border-[#1557E6]/35 dark:border-[#FFD24A]/35 bg-[#1557E6]/8 dark:bg-[#FFD24A]/12 px-2.5 py-1 text-[10px] font-semibold text-[#1557E6] dark:text-[#FFD24A] hover:bg-[#31C8FF]/20"
                        >
                          Sampai 31 Des 23:59
                        </button>
                        {(startsAtInput || endsAtInput) && (
                          <button
                            type="button"
                            onClick={syncKofiScheduleWithMidtrans}
                            className="rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2.5 py-1 text-[10px] font-medium text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                          >
                            Samakan Jadwal Midtrans
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="admin-kofi-start"
                          className="block text-[11px] font-medium text-[#64748B] dark:text-[#8E8E99]"
                        >
                          Mulai (Opsional)
                        </label>
                        <input
                          id="admin-kofi-start"
                          type="datetime-local"
                          value={kofiStartsAtInput}
                          onChange={(e) => setKofiStartsAtInput(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="admin-kofi-end"
                          className="block text-[11px] font-medium text-[#64748B] dark:text-[#8E8E99]"
                        >
                          Berakhir (Opsional)
                        </label>
                        <input
                          id="admin-kofi-end"
                          type="datetime-local"
                          value={kofiEndsAtInput}
                          onChange={(e) => setKofiEndsAtInput(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                        />
                      </div>
                    </div>
                    {(kofiStartsAtInput || kofiEndsAtInput) && (
                      <button
                        type="button"
                        onClick={() => {
                          setKofiStartsAtInput("");
                          setKofiEndsAtInput("");
                        }}
                        className="mt-2 text-[11px] font-medium text-[#1557E6] dark:text-[#FFD24A] hover:underline"
                      >
                        Hapus jadwal (aktif langsung tanpa batas waktu)
                      </button>
                    )}
                    <p className="mt-2 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                      Saat waktu berakhir tiba, tombol di <code>/pro</code> otomatis balik ke Link Produk Utama &amp; Harga Normal. Webhook punya masa tenggang 30 menit agar transaksi mepet batas waktu tetap masuk.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB: MIDTRANS (INDONESIA IDR) ================= */}
          {channelTab === "midtrans" && (
            <div className="mt-5 space-y-5">
              {/* Base Price IDR */}
              <div>
                <label
                  htmlFor="admin-base-price"
                  className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                >
                  Harga Normal (IDR)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[180px]">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#64748B] dark:text-[#8E8E99]">
                      Rp
                    </span>
                    <input
                      id="admin-base-price"
                      type="number"
                      min={1000}
                      max={10000000}
                      step={500}
                      value={basePriceInput}
                      onChange={(e) => setBasePriceInput(e.target.value)}
                      className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2.5 pl-10 pr-3.5 font-mono text-sm text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BASE_PRICE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBasePriceInput(String(preset))}
                        className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                          parsedBase === preset
                            ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#1557E6] dark:text-[#FFD24A]"
                            : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:border-[#1557E6]/40 dark:hover:border-[#FFD24A]/40"
                        }`}
                      >
                        {preset / 1000}k
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Promo Toggle IDR */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB]/80 dark:bg-[#09090B]/80 px-4 py-3.5">
                <div>
                  <div className="text-xs font-semibold text-[#10204A] dark:text-white">
                    Aktifkan Promo / Diskon IDR
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                    Tampilkan harga normal dicoret &amp; potongan harga otomatis di checkout Midtrans
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={promoEnabled}
                  onClick={() => setPromoEnabled((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
                    promoEnabled ? "bg-[#1557E6]" : "bg-[#EFF2F8] dark:bg-[#1F1F28]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      promoEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {promoEnabled && (
                <div className="space-y-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B]/50 p-4">
                  <div>
                    <span className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]">Mode Diskon</span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDiscountType("fixed_price")}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          discountType === "fixed_price"
                            ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#10204A] dark:text-white"
                            : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                        }`}
                      >
                        <Tag className="h-3.5 w-3.5" />
                        Harga Promo Langsung
                      </button>
                      <button
                        type="button"
                        onClick={() => setDiscountType("percent")}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          discountType === "percent"
                            ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#10204A] dark:text-white"
                            : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                        }`}
                      >
                        <Percent className="h-3.5 w-3.5" />
                        Diskon Persen (%)
                      </button>
                    </div>
                  </div>

                  {discountType === "fixed_price" ? (
                    <div>
                      <label
                        htmlFor="admin-promo-price"
                        className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                      >
                        Harga Promo (IDR)
                      </label>
                      <div className="relative mt-1.5">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#64748B] dark:text-[#8E8E99]">
                          Rp
                        </span>
                        <input
                          id="admin-promo-price"
                          type="number"
                          min={1000}
                          max={10000000}
                          step={500}
                          value={promoPriceInput}
                          onChange={(e) => setPromoPriceInput(e.target.value)}
                          className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2.5 pl-10 pr-3.5 font-mono text-sm text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="admin-discount-pct"
                        className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                      >
                        Persentase Diskon (%)
                      </label>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <div className="relative w-32">
                          <input
                            id="admin-discount-pct"
                            type="number"
                            min={1}
                            max={90}
                            step={1}
                            value={discountPercentInput}
                            onChange={(e) => setDiscountPercentInput(e.target.value)}
                            className="w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] py-2.5 pl-3.5 pr-8 font-mono text-sm text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#64748B] dark:text-[#8E8E99]">
                            %
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {PERCENT_PRESETS.map((pct) => (
                            <button
                              key={pct}
                              type="button"
                              onClick={() => setDiscountPercentInput(String(pct))}
                              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                                parsedPercent === pct
                                  ? "border-[#1557E6] dark:border-[#FFD24A] bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#1557E6] dark:text-[#FFD24A]"
                                  : "border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:border-[#1557E6]/40 dark:hover:border-[#FFD24A]/40"
                              }`}
                            >
                              -{pct}%
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="admin-promo-label"
                      className="block text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA]"
                    >
                      Label Badge Promo
                    </label>
                    <input
                      id="admin-promo-label"
                      type="text"
                      maxLength={48}
                      value={promoLabel}
                      onChange={(e) => setPromoLabel(e.target.value)}
                      placeholder="Launch Promo"
                      className="mt-1.5 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3.5 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {LABEL_PRESETS.map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => setPromoLabel(lbl)}
                          className="rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2.5 py-1 text-[10px] font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50 hover:text-[#10204A] dark:hover:text-white"
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="admin-promo-start"
                        className="block text-[11px] font-medium text-[#64748B] dark:text-[#8E8E99]"
                      >
                        Mulai Promo (Opsional)
                      </label>
                      <input
                        id="admin-promo-start"
                        type="datetime-local"
                        value={startsAtInput}
                        onChange={(e) => setStartsAtInput(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="admin-promo-end"
                        className="block text-[11px] font-medium text-[#64748B] dark:text-[#8E8E99]"
                      >
                        Berakhir Promo (Opsional)
                      </label>
                      <input
                        id="admin-promo-end"
                        type="datetime-local"
                        value={endsAtInput}
                        onChange={(e) => setEndsAtInput(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                      />
                    </div>
                  </div>
                  {(startsAtInput || endsAtInput) && (
                    <button
                      type="button"
                      onClick={() => {
                        setStartsAtInput("");
                        setEndsAtInput("");
                      }}
                      className="text-[11px] font-medium text-[#1557E6] dark:text-[#FFD24A] hover:underline"
                    >
                      Hapus jadwal (aktif langsung tanpa batas waktu)
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Save Status & Action Bar */}
          {statusMsg && (
            <div
              className={`mt-5 flex items-start gap-2 rounded-2xl border p-3.5 text-xs ${
                statusMsg.type === "ok"
                  ? "border-emerald-500/35 dark:border-emerald-400/35 bg-[#38D996]/12 text-emerald-700 dark:text-emerald-300"
                  : "border-rose-500/35 bg-rose-500/12 text-rose-700 dark:text-rose-300"
              }`}
            >
              {statusMsg.type === "ok" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--band-border)] dark:border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={saving}
                className="wizzly-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition disabled:opacity-55"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5" />
                    Simpan Semua Perubahan
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-4 py-2.5 text-xs font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:text-[#10204A] dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
            <span className="text-[10px] text-[#64748B] dark:text-[#8E8E99]">
              Menyimpan Midtrans &amp; Ko-fi sekaligus
            </span>
          </div>
        </form>

        {/* Right: Live Preview + Webhook & Integration Status */}
        <div className="space-y-5 lg:col-span-5">
          <div className="surface-card rounded-[28px] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1557E6] dark:text-[#FFD24A]">
                <Sparkles className="h-3.5 w-3.5" />
                Live Preview /pro
              </span>
              <div className="inline-flex rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-0.5 text-[10px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewChannel("kofi")}
                  className={`rounded-md px-2 py-1 transition ${
                    previewChannel === "kofi"
                      ? "bg-[#1557E6] text-white"
                      : "text-[#64748B] dark:text-[#8E8E99] hover:text-[#10204A] dark:hover:text-white"
                  }`}
                >
                  Ko-fi (USD)
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewChannel("midtrans")}
                  className={`rounded-md px-2 py-1 transition ${
                    previewChannel === "midtrans"
                      ? "bg-[#1557E6] text-white"
                      : "text-[#64748B] dark:text-[#8E8E99] hover:text-[#10204A] dark:hover:text-white"
                  }`}
                >
                  Midtrans (IDR)
                </button>
              </div>
            </div>

            {previewChannel === "kofi" ? (
              <div className="mt-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
                    Wizzly Pro Lifetime
                  </span>
                  <span className="rounded-full border border-[#1557E6]/30 dark:border-[#FFD24A]/30 bg-[#31C8FF]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1557E6] dark:text-[#FFD24A]">
                    International
                  </span>
                  {previewKofiPromoActive && (
                    <span className="rounded-full border border-rose-500/35 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
                      {kofiPromoLabel.trim() || promoLabel.trim() || "Promo"}
                      {previewKofiPct > 0 ? ` · -${previewKofiPct}%` : ""}
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-[#10204A] dark:text-white">
                    {formatUsd(previewKofiFinalUsd)}
                  </span>
                  {previewKofiPromoActive && parsedKofiBaseUsd > previewKofiFinalUsd && (
                    <span className="text-sm font-medium text-[#64748B] dark:text-[#8E8E99] line-through">
                      {formatUsd(parsedKofiBaseUsd)}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-[#64748B] dark:text-[#8E8E99]">USD / one-time</span>
                </div>

                {previewKofiPromoActive && (previewKofiSavingsUsd > 0 || parsedKofiEnds) && (
                  <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {previewKofiSavingsUsd > 0
                      ? `Hemat ${formatUsd(previewKofiSavingsUsd)} USD`
                      : "Link diskon aktif"}
                    {parsedKofiEnds
                      ? ` · Berakhir ${new Date(parsedKofiEnds * 1000).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}`
                      : ""}
                  </p>
                )}

                <div className="mt-3 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-2">
                  <div className="text-[10px] font-mono uppercase text-[#64748B] dark:text-[#71717A]">
                    Tujuan Tombol Checkout Aktif
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-[#1557E6] dark:text-[#FFD24A]">
                    {previewKofiActiveUrl || "—"}
                  </div>
                </div>

                {kofiScheduleStatus === "scheduled" && (
                  <p className="mt-2.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                    Promo Ko-fi terjadwal — saat ini masih memakai link &amp; harga normal.
                  </p>
                )}
                {kofiScheduleStatus === "expired" && (
                  <p className="mt-2.5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-2.5 py-1.5 text-[11px] text-rose-800 dark:text-rose-200">
                    Jadwal promo Ko-fi sudah lewat — otomatis kembali ke link produk utama &amp; harga normal.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
                    Wizzly Pro Lifetime
                  </span>
                  {previewPromoActiveIdr && (
                    <span className="rounded-full border border-rose-500/35 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
                      {promoLabel.trim() || "Promo"} · -{previewEffectivePctIdr}%
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold tracking-tight text-[#10204A] dark:text-white">
                    {formatIdr(previewFinalIdr)}
                  </span>
                  {previewPromoActiveIdr && (
                    <span className="text-sm font-medium text-[#64748B] dark:text-[#8E8E99] line-through">
                      {formatIdr(parsedBase)}
                    </span>
                  )}
                  <span className="text-xs text-[#64748B] dark:text-[#8E8E99]">/ sekali bayar</span>
                </div>

                {previewPromoActiveIdr && (
                  <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Hemat {formatIdr(previewSavingsIdr)}
                    {parsedEnds
                      ? ` · Berakhir ${new Date(parsedEnds * 1000).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}`
                      : ""}
                  </p>
                )}

                {idrScheduleStatus === "scheduled" && (
                  <p className="mt-2.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                    Promo terjadwal — belum aktif sampai waktu mulai tiba.
                  </p>
                )}
                {idrScheduleStatus === "expired" && (
                  <p className="mt-2.5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-2.5 py-1.5 text-[11px] text-rose-800 dark:text-rose-200">
                    Jadwal promo sudah lewat — harga otomatis kembali ke harga normal.
                  </p>
                )}
              </div>
            )}

            <div className="mt-3 flex justify-end">
              <Link
                href="/pro"
                target="_blank"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1557E6] dark:text-[#FFD24A] hover:underline"
              >
                Lihat Halaman /pro Live
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Integration & Webhook Health Card */}
          <div className="surface-card rounded-[28px] p-5 sm:p-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
              Status Integrasi &amp; Webhook
            </p>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] dark:text-[#8E8E99]">Ko-fi Webhook</dt>
                <dd
                  className={`font-mono font-semibold ${
                    kofiInfo?.configured ? "text-emerald-700 dark:text-emerald-300" : "text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {kofiInfo?.configured ? "Aktif & Sinkron D1" : "Token belum diset"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] dark:text-[#8E8E99]">Midtrans API</dt>
                <dd
                  className={`font-mono font-semibold ${
                    !midtransInfo?.configured
                      ? "text-rose-700 dark:text-rose-300"
                      : midtransInfo.isSandbox
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {!midtransInfo?.configured
                    ? "Belum diset"
                    : midtransInfo.isSandbox
                      ? "Sandbox Mode"
                      : "Production Live"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#64748B] dark:text-[#8E8E99]">Email Resend</dt>
                <dd className="font-mono text-[#334155] dark:text-[#E4E4E7]">
                  {midtransInfo?.emailConfigured ? "Aktif" : "Opsional (belum diset)"}
                </dd>
              </div>
            </dl>

            {/* Copyable Ko-fi Webhook Endpoint */}
            <div className="mt-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#71717A]">
                  Ko-fi Webhook URL (Tetap Sama)
                </span>
                <button
                  type="button"
                  onClick={handleCopyWebhook}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2 py-0.5 text-[10px] font-medium text-[#334155] dark:text-[#E4E4E7] hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50 hover:text-[#10204A] dark:hover:text-white"
                >
                  {copiedWebhook ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-700 dark:text-emerald-300" />
                      Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Salin
                    </>
                  )}
                </button>
              </div>
              <div className="mt-1 truncate font-mono text-[11px] text-[#5A6785] dark:text-[#A1A1AA]">
                {kofiInfo?.webhookUrl || "https://wizzly.web.id/api/kofi-webhook"}
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#64748B] dark:text-[#8E8E99]">
                URL &amp; Verification Token di dashboard Ko-fi tidak berubah saat kamu mengganti harga atau link diskon di sini.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
