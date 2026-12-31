"use client";

import React, { useMemo, useState } from "react";
import {
  BarChart3,
  Check,
  Copy,
  Database,
  Loader2,
  MessageSquareText,
  Monitor,
  RefreshCw,
  Trash2,
} from "lucide-react";
import {
  DUAL_MONITOR_INTEREST_OPTIONS,
  MONITOR_SETUP_OPTIONS,
  PRICE_FEEDBACK_OPTIONS,
  PRO_FEATURE_CANDIDATES,
} from "@/data/proSurveyData";
import {
  getSupabaseClient,
  PRO_SURVEY_SETUP_SQL,
  type WizzlyProSurveyRow,
} from "@/lib/supabase";

interface ProSurveyManagerProps {
  responses: WizzlyProSurveyRow[];
  tableReady: boolean;
  onRefresh: () => Promise<void>;
}

export function ProSurveyManager({
  responses,
  tableReady,
  onRefresh,
}: ProSurveyManagerProps) {
  const [copiedSql, setCopiedSql] = useState(false);
  const [onlyWithNotes, setOnlyWithNotes] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const stats = useMemo(() => {
    const total = responses.length;
    const multiMonitorCount = responses.filter(
      (r) => r.monitor_setup === "2 Monitors" || r.monitor_setup === "3+ Monitors"
    ).length;
    const veryInterestedCount = responses.filter(
      (r) => r.dual_monitor_interest === "very_interested"
    ).length;
    const willingToBuyCount = responses.filter(
      (r) => r.price_feedback === "buy_now" || r.price_feedback === "bundle_more"
    ).length;

    const featureCounts = new Map<string, number>();
    for (const feat of PRO_FEATURE_CANDIDATES) {
      featureCounts.set(feat.id, 0);
    }
    for (const r of responses) {
      for (const f of r.selected_features ?? []) {
        featureCounts.set(f, (featureCounts.get(f) ?? 0) + 1);
      }
    }

    const sortedFeatures = [...PRO_FEATURE_CANDIDATES]
      .map((f) => ({
        ...f,
        count: featureCounts.get(f.id) ?? 0,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      total,
      multiMonitorPct: total > 0 ? Math.round((multiMonitorCount / total) * 100) : 0,
      veryInterestedPct: total > 0 ? Math.round((veryInterestedCount / total) * 100) : 0,
      willingToBuyPct: total > 0 ? Math.round((willingToBuyCount / total) * 100) : 0,
      sortedFeatures,
    };
  }, [responses]);

  const visibleResponses = useMemo(() => {
    if (!onlyWithNotes) return responses;
    return responses.filter((r) => Boolean(r.notes?.trim() || r.contact?.trim()));
  }, [responses, onlyWithNotes]);

  if (!tableReady) {
    const handleCopySql = () => {
      navigator.clipboard?.writeText(PRO_SURVEY_SETUP_SQL).catch(() => {});
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    };

    return (
      <div className="surface-card rounded-[28px] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#1557E6]/35 dark:border-[#FFD24A]/35 bg-[#1557E6]/10 dark:bg-[#FFD24A]/15 text-[#1557E6] dark:text-[#FFD24A]">
            <Database className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#10204A] dark:text-[#FAFAFA] sm:text-lg">
              Aktifkan Tabel Pro Survey di Supabase
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5A6785] dark:text-[#A1A1AA]">
              Tabel <span className="font-mono text-[#1557E6] dark:text-[#FFD24A]">public.wizzly_pro_surveys</span> belum
              dibuat. Jalankan SQL berikut sekali saja di{" "}
              <strong className="text-[#10204A] dark:text-[#FAFAFA]">Supabase → SQL Editor</strong>, lalu klik{" "}
              <strong className="text-[#10204A] dark:text-[#FAFAFA]">Cek Lagi</strong>.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-4">
          <pre className="max-h-72 overflow-auto font-mono text-[11px] leading-relaxed text-[#5A6785] dark:text-[#A1A1AA]">
            {PRO_SURVEY_SETUP_SQL}
          </pre>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--band-border)] dark:border-white/10 pt-3">
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1557E6] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            >
              {copiedSql ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  SQL Disalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin SQL Setup
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => void onRefresh()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#EFF2F8] dark:bg-[#1A1A22] px-4 py-2 text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA] transition hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Cek Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleDelete = async (row: WizzlyProSurveyRow) => {
    if (!window.confirm(`Hapus respon survei #${row.id}?`)) return;
    setBusyId(row.id);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("wizzly_pro_surveys")
        .delete()
        .eq("id", row.id);
      if (error) throw error;
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Summary */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Total Responden
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#10204A] dark:text-[#FAFAFA]">
            {stats.total}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Cocok Harga $3.99 Lifetime
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
            {stats.willingToBuyPct}%
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Pakai 2+ Monitor
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#1557E6] dark:text-[#FFD24A]">
            {stats.multiMonitorPct}%
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Sangat Butuh Dual-Monitor
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-amber-700 dark:text-amber-300">
            {stats.veryInterestedPct}%
          </p>
        </div>
      </div>

      {responses.length === 0 ? (
        <div className="surface-card rounded-[28px] p-10 text-center">
          <BarChart3 className="mx-auto h-8 w-8 text-[#1557E6] dark:text-[#FFD24A]/60" />
          <p className="mt-3 text-sm font-semibold text-[#10204A] dark:text-[#FAFAFA]">
            Belum ada jawaban survei masuk
          </p>
          <p className="mt-1 text-xs text-[#5A6785] dark:text-[#A1A1AA]">
            Bagikan link <span className="font-mono text-[#1557E6] dark:text-[#FFD24A]">/survey</span> ke pengguna web
            atau Threads untuk mulai mengumpulkan suara.
          </p>
        </div>
      ) : (
        <>
          {/* Charts & Breakdown */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Price Feedback Breakdown */}
            <div className="surface-card rounded-[28px] p-5 sm:p-6">
              <h3 className="text-sm font-bold text-[#10204A] dark:text-[#FAFAFA]">
                Respon Harga ($3.99 Lifetime • 2 Device)
              </h3>
              <div className="mt-4 space-y-3">
                {PRICE_FEEDBACK_OPTIONS.map((opt) => {
                  const count = responses.filter((r) => r.price_feedback === opt.id).length;
                  const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                  return (
                    <div key={opt.id}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#5A6785] dark:text-[#A1A1AA]">{opt.label.id}</span>
                        <span className="shrink-0 font-mono font-semibold text-[#10204A] dark:text-[#FAFAFA]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F6F7FB] dark:bg-[#09090B]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2878FF] to-[#31C8FF] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dual-Monitor Interest + Monitor Setup */}
            <div className="surface-card rounded-[28px] p-5 sm:p-6">
              <h3 className="text-sm font-bold text-[#10204A] dark:text-[#FAFAFA]">
                Minat Dual-Monitor &amp; Setup Layar
              </h3>
              <div className="mt-4 space-y-3">
                {DUAL_MONITOR_INTEREST_OPTIONS.map((opt) => {
                  const count = responses.filter(
                    (r) => r.dual_monitor_interest === opt.id
                  ).length;
                  const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                  return (
                    <div key={opt.id}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#5A6785] dark:text-[#A1A1AA]">{opt.label.id}</span>
                        <span className="shrink-0 font-mono font-semibold text-[#10204A] dark:text-[#FAFAFA]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F6F7FB] dark:bg-[#09090B]">
                        <div
                          className="h-full rounded-full bg-[#38D996] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--band-border)] dark:border-white/10 pt-4">
                {MONITOR_SETUP_OPTIONS.map((m) => {
                  const count = responses.filter((r) => r.monitor_setup === m.id).length;
                  return (
                    <span
                      key={m.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] px-3 py-1 text-[11px] text-[#5A6785] dark:text-[#A1A1AA]"
                    >
                      <Monitor className="h-3 w-3 text-[#1557E6] dark:text-[#FFD24A]" />
                      {m.label.id}: <strong className="font-mono text-[#10204A] dark:text-[#FAFAFA]">{count}</strong>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Requested Pro Features */}
          <div className="surface-card rounded-[28px] p-5 sm:p-6">
            <h3 className="text-sm font-bold text-[#10204A] dark:text-[#FAFAFA]">
              Ranking Fitur Pro Paling Banyak Dipilih
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {stats.sortedFeatures.map((feat) => {
                const pct = stats.total > 0 ? Math.round((feat.count / stats.total) * 100) : 0;
                return (
                  <div
                    key={feat.id}
                    className="rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B]/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#10204A] dark:text-[#FAFAFA]">{feat.label.id}</span>
                      <span className="shrink-0 font-mono text-[#1557E6] dark:text-[#FFD24A]">
                        {feat.count} vote ({pct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFF2F8] dark:bg-[#1A1A22]">
                      <div
                        className="h-full rounded-full bg-[#1557E6]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Individual Responses & Notes */}
          <div className="surface-card rounded-[28px] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#10204A] dark:text-[#FAFAFA]">
                <MessageSquareText className="h-4 w-4 text-[#1557E6] dark:text-[#FFD24A]" />
                Detail Jawaban &amp; Masukan ({visibleResponses.length})
              </h3>
              <button
                type="button"
                onClick={() => setOnlyWithNotes((v) => !v)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                  onlyWithNotes
                    ? "border-[#2878FF] bg-[#1557E6] text-white"
                    : "border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:text-[#FAFAFA]"
                }`}
              >
                {onlyWithNotes ? "Hanya yang ada catatan" : "Semua jawaban"}
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {visibleResponses.map((row) => {
                const isBusy = busyId === row.id;
                const priceLabel =
                  PRICE_FEEDBACK_OPTIONS.find((p) => p.id === row.price_feedback)?.label.id ??
                  row.price_feedback;
                return (
                  <div
                    key={row.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B]/70 p-3.5"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono text-[#64748B] dark:text-[#8E8E99]">#{row.id}</span>
                        <span className="rounded bg-[#EFF2F8] dark:bg-[#1A1A22] px-2 py-0.5 font-semibold text-[#10204A] dark:text-[#FAFAFA]">
                          {row.monitor_setup}
                        </span>
                        <span className="rounded border border-[#1557E6] dark:border-[#FFD24A]/25 bg-[#1557E6]/8 dark:bg-[#FFD24A]/12 px-2 py-0.5 text-[#1557E6] dark:text-[#FFD24A]">
                          {row.dual_monitor_interest}
                        </span>
                        <span className="text-[#5A6785] dark:text-[#A1A1AA]">{priceLabel}</span>
                      </div>

                      {row.notes && (
                        <p className="text-xs leading-relaxed text-[#10204A] dark:text-[#FAFAFA]">
                          &ldquo;{row.notes}&rdquo;
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-[#64748B] dark:text-[#8E8E99]">
                        <span>
                          {new Date(row.created_at).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        {row.contact && (
                          <span className="text-emerald-700 dark:text-emerald-300">Kontak: {row.contact}</span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleDelete(row)}
                      disabled={isBusy}
                      aria-label={`Hapus survei #${row.id}`}
                      className="rounded-lg border border-[#FF647C]/25 bg-rose-500/10 dark:bg-rose-500/12 p-1.5 text-rose-600 dark:text-rose-400 transition hover:bg-[#FF647C]/20 disabled:opacity-50"
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
