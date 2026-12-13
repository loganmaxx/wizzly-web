"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Percent,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  Tag,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";

type DiscountType = "fixed_price" | "percent";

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
  updatedAt: number | null;
  source: "d1" | "env_fallback";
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
  stats?: {
    paidCount: number;
    paidRevenueIdr: number;
    pendingCount: number;
  };
}

function formatIdr(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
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

const BASE_PRICE_PRESETS = [39_000, 49_000, 59_000, 65_000];
const PERCENT_PRESETS = [10, 15, 20, 25, 30, 50];
const LABEL_PRESETS = ["Launch Promo", "Early Bird", "Flash Sale", "Ramadan Sale"];

export function ProPricingManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [savedPricing, setSavedPricing] = useState<AdminPricingData | null>(null);
  const [midtransInfo, setMidtransInfo] = useState<{
    configured: boolean;
    isSandbox: boolean;
    emailConfigured: boolean;
  } | null>(null);
  const [stats, setStats] = useState<{
    paidCount: number;
    paidRevenueIdr: number;
    pendingCount: number;
  }>({ paidCount: 0, paidRevenueIdr: 0, pendingCount: 0 });

  const [basePriceInput, setBasePriceInput] = useState("49000");
  const [promoEnabled, setPromoEnabled] = useState(true);
  const [discountType, setDiscountType] = useState<DiscountType>("fixed_price");
  const [promoPriceInput, setPromoPriceInput] = useState("39000");
  const [discountPercentInput, setDiscountPercentInput] = useState("20");
  const [promoLabel, setPromoLabel] = useState("Launch Promo");
  const [startsAtInput, setStartsAtInput] = useState("");
  const [endsAtInput, setEndsAtInput] = useState("");

  const applyFromServer = useCallback((p: AdminPricingData) => {
    setSavedPricing(p);
    setBasePriceInput(String(p.basePriceIdr));
    setPromoEnabled(p.promoEnabled);
    setDiscountType(p.discountType);
    setPromoPriceInput(String(p.promoPriceIdr ?? Math.max(1000, p.basePriceIdr - 10_000)));
    setDiscountPercentInput(String(p.discountPercent ?? 20));
    setPromoLabel(p.promoLabel ?? "");
    setStartsAtInput(unixToLocalInput(p.promoStartsAt));
    setEndsAtInput(unixToLocalInput(p.promoEndsAt));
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
            "Gagal memuat pengaturan harga dari Cloudflare D1. Pastikan wizzly-web sudah di-deploy dan migrasi 002_checkout_orders.sql sudah dijalankan."
        );
        return;
      }

      applyFromServer(data.pricing);
      if (data.midtrans) setMidtransInfo(data.midtrans);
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

  // Live preview calculation matching functions/_lib/midtrans.ts
  const parsedBase = Math.round(Number(basePriceInput) || 0);
  const parsedPromoPrice = Math.round(Number(promoPriceInput) || 0);
  const parsedPercent = Math.round(Number(discountPercentInput) || 0);
  const parsedStarts = localInputToUnix(startsAtInput);
  const parsedEnds = localInputToUnix(endsAtInput);
  const nowSecs = Math.floor(Date.now() / 1000);
  const withinWindow =
    (!parsedStarts || nowSecs >= parsedStarts) && (!parsedEnds || nowSecs < parsedEnds);

  let previewFinal = parsedBase >= 1000 ? parsedBase : 0;
  if (promoEnabled && parsedBase >= 1000 && withinWindow) {
    if (discountType === "percent" && parsedPercent >= 1 && parsedPercent <= 90) {
      previewFinal = Math.max(1000, Math.round((parsedBase * (100 - parsedPercent)) / 100));
    } else if (
      discountType === "fixed_price" &&
      parsedPromoPrice >= 1000 &&
      parsedPromoPrice < parsedBase
    ) {
      previewFinal = parsedPromoPrice;
    }
  }
  const previewSavings = Math.max(0, parsedBase - previewFinal);
  const previewPromoActive = previewSavings > 0;
  const previewEffectivePct = previewPromoActive
    ? Math.max(1, Math.round((previewSavings / parsedBase) * 100))
    : 0;

  const scheduleStatus =
    promoEnabled && parsedStarts && nowSecs < parsedStarts
      ? "scheduled"
      : promoEnabled && parsedEnds && nowSecs >= parsedEnds
        ? "expired"
        : promoEnabled
          ? "live"
          : "off";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (parsedBase < 1000 || parsedBase > 10_000_000) {
      setStatusMsg({
        type: "err",
        text: "Harga normal harus antara Rp 1.000 sampai Rp 10.000.000.",
      });
      return;
    }
    if (promoEnabled && discountType === "fixed_price") {
      if (parsedPromoPrice < 1000 || parsedPromoPrice >= parsedBase) {
        setStatusMsg({
          type: "err",
          text: "Harga promo harus minimal Rp 1.000 dan lebih rendah dari harga normal.",
        });
        return;
      }
    }
    if (promoEnabled && discountType === "percent") {
      if (parsedPercent < 1 || parsedPercent > 90) {
        setStatusMsg({
          type: "err",
          text: "Persentase diskon harus antara 1% sampai 90%.",
        });
        return;
      }
    }
    if (parsedStarts && parsedEnds && parsedEnds <= parsedStarts) {
      setStatusMsg({
        type: "err",
        text: "Waktu berakhir promo harus lebih lambat dari waktu mulai.",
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
        }),
      });
      const data = (await res.json().catch(() => null)) as AdminPricingResponse | null;
      if (!res.ok || !data?.ok || !data.pricing) {
        setStatusMsg({
          type: "err",
          text: data?.message || "Gagal menyimpan harga & promo ke Cloudflare D1.",
        });
        return;
      }

      applyFromServer(data.pricing);
      if (data.stats) setStats(data.stats);
      setStatusMsg({
        type: "ok",
        text: data.pricing.promoActive
          ? `Tersimpan! Harga live di /pro sekarang ${formatIdr(data.pricing.finalPriceIdr)} (diskon ${data.pricing.effectiveDiscountPercent}% dari ${formatIdr(data.pricing.basePriceIdr)}).`
          : `Tersimpan! Harga live di /pro sekarang ${formatIdr(data.pricing.finalPriceIdr)}.`,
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

  if (loading) {
    return (
      <div className="surface-card flex items-center justify-center gap-2 rounded-3xl p-10 text-xs text-[#AAB9D4]">
        <Loader2 className="h-4 w-4 animate-spin text-[#31C8FF]" />
        Memuat konfigurasi harga Wizzly Pro dari Cloudflare D1...
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Editor Form */}
      <form
        onSubmit={handleSave}
        className="surface-card rounded-3xl p-6 sm:p-7 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#31C8FF]">
              Wizzly Pro Pricing & Promo
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              Atur Harga Normal, Diskon & Jadwal Promo
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void fetchPricing()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#263957] bg-[#111D38] px-3 py-1.5 text-[11px] font-medium text-[#AAB9D4] transition hover:border-[#31C8FF]/50 hover:text-white"
          >
            <RefreshCw className="h-3 w-3" />
            Muat Ulang
          </button>
        </div>

        {loadError && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{loadError}</span>
          </div>
        )}

        {/* Base Price */}
        <div className="mt-5">
          <label
            htmlFor="admin-base-price"
            className="block text-xs font-semibold text-[#F5F8FF]"
          >
            Harga Normal (IDR)
          </label>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px]">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#8496B7]">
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
                className="w-full rounded-xl border border-[#263957] bg-[#0B152E] py-2.5 pl-10 pr-3.5 font-mono text-sm text-white outline-none focus:border-[#31C8FF]"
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
                      ? "border-[#31C8FF] bg-[#31C8FF]/15 text-[#31C8FF]"
                      : "border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:border-[#31C8FF]/40"
                  }`}
                >
                  {preset / 1000}k
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Promo Toggle */}
        <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-[#263957] bg-[#0B152E]/80 px-4 py-3.5">
          <div>
            <div className="text-xs font-semibold text-white">Aktifkan Promo / Diskon</div>
            <div className="mt-0.5 text-[11px] text-[#8496B7]">
              Tampilkan harga normal dicoret & potongan harga otomatis di halaman /pro
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={promoEnabled}
            onClick={() => setPromoEnabled((v) => !v)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
              promoEnabled ? "bg-[#2878FF]" : "bg-[#263957]"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                promoEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Promo Controls */}
        {promoEnabled && (
          <div className="mt-4 space-y-4 rounded-2xl border border-[#263957] bg-[#0B152E]/50 p-4">
            {/* Discount mode segmented control */}
            <div>
              <span className="block text-xs font-semibold text-[#F5F8FF]">Mode Diskon</span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDiscountType("fixed_price")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    discountType === "fixed_price"
                      ? "border-[#31C8FF] bg-[#2878FF]/20 text-white"
                      : "border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:text-white"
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
                      ? "border-[#31C8FF] bg-[#2878FF]/20 text-white"
                      : "border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:text-white"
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
                  className="block text-xs font-semibold text-[#F5F8FF]"
                >
                  Harga Promo (IDR)
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#8496B7]">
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
                    className="w-full rounded-xl border border-[#263957] bg-[#0B152E] py-2.5 pl-10 pr-3.5 font-mono text-sm text-white outline-none focus:border-[#31C8FF]"
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#8496B7]">
                  Contoh: Harga normal Rp 49.000 → Harga promo Rp 39.000 (otomatis dihitung -20%).
                </p>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="admin-discount-pct"
                  className="block text-xs font-semibold text-[#F5F8FF]"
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
                      className="w-full rounded-xl border border-[#263957] bg-[#0B152E] py-2.5 pl-3.5 pr-8 font-mono text-sm text-white outline-none focus:border-[#31C8FF]"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#8496B7]">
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
                            ? "border-[#31C8FF] bg-[#31C8FF]/15 text-[#31C8FF]"
                            : "border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:border-[#31C8FF]/40"
                        }`}
                      >
                        -{pct}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Promo Label */}
            <div>
              <label
                htmlFor="admin-promo-label"
                className="block text-xs font-semibold text-[#F5F8FF]"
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
                className="mt-1.5 w-full rounded-xl border border-[#263957] bg-[#0B152E] px-3.5 py-2 text-xs text-white outline-none focus:border-[#31C8FF]"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {LABEL_PRESETS.map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setPromoLabel(lbl)}
                    className="rounded-lg border border-[#263957] bg-[#111D38] px-2.5 py-1 text-[10px] font-medium text-[#AAB9D4] transition hover:border-[#31C8FF]/50 hover:text-white"
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Promo Schedule */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="admin-promo-start"
                  className="block text-[11px] font-semibold text-[#AAB9D4]"
                >
                  Mulai Promo (Opsional)
                </label>
                <input
                  id="admin-promo-start"
                  type="datetime-local"
                  value={startsAtInput}
                  onChange={(e) => setStartsAtInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#263957] bg-[#0B152E] px-3 py-2 text-xs text-white outline-none focus:border-[#31C8FF]"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-promo-end"
                  className="block text-[11px] font-semibold text-[#AAB9D4]"
                >
                  Berakhir Promo (Opsional)
                </label>
                <input
                  id="admin-promo-end"
                  type="datetime-local"
                  value={endsAtInput}
                  onChange={(e) => setEndsAtInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#263957] bg-[#0B152E] px-3 py-2 text-xs text-white outline-none focus:border-[#31C8FF]"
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
                className="text-[11px] font-medium text-[#31C8FF] hover:underline"
              >
                Hapus jadwal (aktif langsung tanpa batas waktu)
              </button>
            )}
          </div>
        )}

        {statusMsg && (
          <div
            className={`mt-4 flex items-start gap-2 rounded-2xl border p-3.5 text-xs ${
              statusMsg.type === "ok"
                ? "border-[#38D996]/35 bg-[#38D996]/12 text-[#38D996]"
                : "border-rose-500/35 bg-rose-500/12 text-rose-300"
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

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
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
                Simpan Harga & Promo
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#263957] bg-[#111D38] px-4 py-2.5 text-xs font-medium text-[#AAB9D4] transition hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </form>

      {/* Right: Live Preview + Midtrans Status */}
      <div className="space-y-5 lg:col-span-5">
        <div className="surface-card rounded-3xl p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#31C8FF]">
              <Sparkles className="h-3.5 w-3.5" />
              Live Preview Halaman /pro
            </span>
            <Link
              href="/pro"
              target="_blank"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#31C8FF] hover:underline"
            >
              Buka /pro
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <div className="mt-4 rounded-2xl border border-[#263957] bg-[#0B152E] p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8496B7]">
                Wizzly Pro Lifetime
              </span>
              {previewPromoActive && (
                <span className="rounded-full border border-rose-500/35 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                  {promoLabel.trim() || "Promo"} · -{previewEffectivePct}%
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <span className="text-3xl font-extrabold tracking-tight text-white">
                {formatIdr(previewFinal)}
              </span>
              {previewPromoActive && (
                <span className="text-sm font-medium text-[#8496B7] line-through">
                  {formatIdr(parsedBase)}
                </span>
              )}
              <span className="text-xs text-[#8496B7]">/ sekali bayar</span>
            </div>

            {previewPromoActive && (
              <p className="mt-1.5 text-xs font-medium text-[#38D996]">
                Hemat {formatIdr(previewSavings)}
                {parsedEnds
                  ? ` · Berakhir ${new Date(parsedEnds * 1000).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}`
                  : ""}
              </p>
            )}

            {scheduleStatus === "scheduled" && (
              <p className="mt-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                Promo terjadwal — belum aktif sampai waktu mulai tiba.
              </p>
            )}
            {scheduleStatus === "expired" && (
              <p className="mt-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-2.5 py-1.5 text-[11px] text-rose-200">
                Jadwal promo sudah lewat — harga otomatis kembali ke harga normal.
              </p>
            )}
          </div>
        </div>

        {/* Midtrans & Sales Summary */}
        <div className="surface-card rounded-3xl p-6">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8496B7]">
            Ringkasan Checkout Midtrans
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#263957] bg-[#0B152E] p-3.5">
              <div className="text-[10px] font-mono uppercase text-[#8496B7]">Order Lunas</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#38D996]">
                {stats.paidCount}
              </div>
              <div className="mt-0.5 text-[10px] text-[#8496B7]">
                {stats.pendingCount} pending
              </div>
            </div>
            <div className="rounded-2xl border border-[#263957] bg-[#0B152E] p-3.5">
              <div className="text-[10px] font-mono uppercase text-[#8496B7]">Total Omzet</div>
              <div className="mt-1 font-mono text-lg font-bold text-white">
                {formatIdr(stats.paidRevenueIdr)}
              </div>
              <div className="mt-0.5 text-[10px] text-[#8496B7]">via Midtrans</div>
            </div>
          </div>

          {midtransInfo && (
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-[#8496B7]">Midtrans API</dt>
                <dd
                  className={`font-mono font-semibold ${
                    !midtransInfo.configured
                      ? "text-rose-300"
                      : midtransInfo.isSandbox
                        ? "text-amber-300"
                        : "text-[#38D996]"
                  }`}
                >
                  {!midtransInfo.configured
                    ? "Belum diset"
                    : midtransInfo.isSandbox
                      ? "Sandbox Mode"
                      : "Production Live"}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#8496B7]">Email Resend</dt>
                <dd className="font-mono text-[#AAB9D4]">
                  {midtransInfo.emailConfigured ? "Aktif" : "Opsional (belum diset)"}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
