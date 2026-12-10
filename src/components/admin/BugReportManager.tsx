"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Database,
  Loader2,
  RefreshCw,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import {
  BUG_REPORTS_SETUP_SQL,
  getSupabaseClient,
  type BugReportStatus,
  type BugSeverity,
  type WizzlyBugReportRow,
} from "@/lib/supabase";

interface BugReportManagerProps {
  reports: WizzlyBugReportRow[];
  tableReady: boolean;
  onRefresh: () => Promise<void>;
}

const STATUS_META: Record<
  BugReportStatus,
  { label: string; badgeClass: string }
> = {
  open: {
    label: "Belum Fix",
    badgeClass:
      "border-[#FF647C]/35 bg-[#FF647C]/12 text-[#FF647C]",
  },
  in_progress: {
    label: "Dikerjakan",
    badgeClass:
      "border-[#FFBD59]/35 bg-[#FFBD59]/12 text-[#FFBD59]",
  },
  fixed: {
    label: "Sudah Fix",
    badgeClass:
      "border-[#38D996]/35 bg-[#38D996]/12 text-[#38D996]",
  },
  wont_fix: {
    label: "Ditutup",
    badgeClass:
      "border-[#263957] bg-[#1B2B49] text-[#AAB9D4]",
  },
};

const SEVERITY_META: Record<
  BugSeverity,
  { label: string; dotClass: string; badgeClass: string }
> = {
  low: {
    label: "Low",
    dotClass: "bg-[#38D996]",
    badgeClass: "border-[#38D996]/30 bg-[#38D996]/10 text-[#38D996]",
  },
  medium: {
    label: "Medium",
    dotClass: "bg-[#31C8FF]",
    badgeClass: "border-[#31C8FF]/30 bg-[#31C8FF]/10 text-[#31C8FF]",
  },
  high: {
    label: "High",
    dotClass: "bg-[#FFBD59]",
    badgeClass: "border-[#FFBD59]/30 bg-[#FFBD59]/10 text-[#FFBD59]",
  },
  critical: {
    label: "Critical",
    dotClass: "bg-[#FF647C]",
    badgeClass: "border-[#FF647C]/35 bg-[#FF647C]/15 text-[#FF647C]",
  },
};

export function BugReportManager({
  reports,
  tableReady,
  onRefresh,
}: BugReportManagerProps) {
  const [copiedSql, setCopiedSql] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | BugReportStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});
  const [fixVersionDrafts, setFixVersionDrafts] = useState<Record<number, string>>({});

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const r of reports) {
      if (r.category) set.add(r.category);
    }
    return Array.from(set).sort();
  }, [reports]);

  const counts = useMemo(() => {
    const c = {
      all: reports.length,
      open: 0,
      in_progress: 0,
      fixed: 0,
      wont_fix: 0,
    };
    for (const r of reports) {
      if (r.status in c) c[r.status]++;
    }
    return c;
  }, [reports]);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (categoryFilter !== "all" && r.category !== categoryFilter) return false;
      if (q) {
        const hay = [
          r.title,
          r.description,
          r.category,
          r.app_version,
          r.windows_version,
          r.reporter_name ?? "",
          r.reporter_contact ?? "",
          r.admin_note ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reports, statusFilter, categoryFilter, searchQuery]);

  if (!tableReady) {
    const handleCopySql = () => {
      navigator.clipboard?.writeText(BUG_REPORTS_SETUP_SQL).catch(() => {});
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    };

    return (
      <div className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#FFBD59]/35 bg-[#FFBD59]/12 text-[#FFBD59]">
            <Database className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#F5F8FF] sm:text-lg">
              Aktifkan Tabel Bug Reports di Supabase
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#AAB9D4]">
              Tabel <span className="font-mono text-[#31C8FF]">public.wizzly_bug_reports</span> belum
              dibuat di database Supabase kamu. Jalankan SQL berikut sekali saja di{" "}
              <strong className="text-[#F5F8FF]">Supabase → SQL Editor</strong>, lalu klik{" "}
              <strong className="text-[#F5F8FF]">Cek Lagi</strong>.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-[#263957] bg-[#080F24] p-4">
          <pre className="max-h-72 overflow-auto font-mono text-[11px] leading-relaxed text-[#AAB9D4]">
            {BUG_REPORTS_SETUP_SQL}
          </pre>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#263957] pt-3">
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2878FF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4590FF]"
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#263957] bg-[#1B2B49] px-4 py-2 text-xs font-semibold text-[#F5F8FF] transition hover:border-[#31C8FF]/50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Cek Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const updateStatus = async (row: WizzlyBugReportRow, nextStatus: BugReportStatus) => {
    setBusyId(row.id);
    setFeedback(null);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("wizzly_bug_reports")
        .update({
          status: nextStatus,
          fixed_at: nextStatus === "fixed" ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", row.id);
      if (error) throw error;
      await onRefresh();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal mengubah status bug.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleQuickToggleFixed = async (row: WizzlyBugReportRow) => {
    const nextStatus: BugReportStatus = row.status === "fixed" ? "open" : "fixed";
    await updateStatus(row, nextStatus);
  };

  const handleSaveNotes = async (row: WizzlyBugReportRow) => {
    setBusyId(row.id);
    setFeedback(null);
    const noteVal = (noteDrafts[row.id] ?? row.admin_note ?? "").trim();
    const fixVerVal = (fixVersionDrafts[row.id] ?? row.fixed_in_version ?? "").trim();

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("wizzly_bug_reports")
        .update({
          admin_note: noteVal || null,
          fixed_in_version: fixVerVal || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", row.id);
      if (error) throw error;
      await onRefresh();
      setFeedback({ type: "ok", text: `Catatan bug #${row.id} tersimpan.` });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal menyimpan catatan.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (row: WizzlyBugReportRow) => {
    if (!window.confirm(`Hapus laporan bug #${row.id} ("${row.title}")?`)) return;
    setBusyId(row.id);
    setFeedback(null);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("wizzly_bug_reports")
        .delete()
        .eq("id", row.id);
      if (error) throw error;
      await onRefresh();
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal menghapus laporan bug.",
      });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="surface-card rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: `Semua (${counts.all})` },
                { id: "open", label: `Belum Fix (${counts.open})` },
                { id: "in_progress", label: `Dikerjakan (${counts.in_progress})` },
                { id: "fixed", label: `Sudah Fix (${counts.fixed})` },
                { id: "wont_fix", label: `Ditutup (${counts.wont_fix})` },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2878FF] text-white"
                      : "border border-[#263957] bg-[#080F24]/60 text-[#AAB9D4] hover:border-[#4590FF]/50 hover:text-[#F5F8FF]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter kategori bug"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#263957] bg-[#080F24] px-3 py-1.5 text-xs text-[#F5F8FF] focus:border-[#31C8FF] focus:outline-none"
            >
              <option value="all">Semua Area</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#AAB9D4]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari bug..."
                className="w-44 rounded-xl border border-[#263957] bg-[#080F24] py-1.5 pl-8 pr-3 text-xs text-[#F5F8FF] placeholder:text-[#8496B7] focus:border-[#31C8FF] focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-3 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${
              feedback.type === "ok"
                ? "border-[#38D996]/35 bg-[#38D996]/12 text-[#38D996]"
                : "border-[#FF647C]/35 bg-[#FF647C]/12 text-[#FF647C]"
            }`}
          >
            {feedback.type === "ok" ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* Bug Checklist */}
      {filteredReports.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center">
          <Bug className="mx-auto h-8 w-8 text-[#31C8FF]/60" />
          <p className="mt-3 text-sm font-semibold text-[#F5F8FF]">
            {reports.length === 0
              ? "Belum ada laporan bug masuk"
              : "Tidak ada bug yang cocok dengan filter"}
          </p>
          <p className="mt-1 text-xs text-[#AAB9D4]">
            {reports.length === 0
              ? "Laporan dari halaman /bug-report akan otomatis muncul di sini supaya bisa kamu centang saat sudah di-fix."
              : "Coba ubah filter status, area, atau kata kunci pencarian."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReports.map((row) => {
            const isFixed = row.status === "fixed";
            const isExpanded = expandedId === row.id;
            const isBusy = busyId === row.id;
            const statusInfo = STATUS_META[row.status] ?? STATUS_META.open;
            const sevInfo = SEVERITY_META[row.severity] ?? SEVERITY_META.medium;
            const noteVal = noteDrafts[row.id] ?? row.admin_note ?? "";
            const fixVerVal = fixVersionDrafts[row.id] ?? row.fixed_in_version ?? "";

            return (
              <div
                key={row.id}
                className={`surface-card overflow-hidden rounded-2xl transition ${
                  isFixed ? "opacity-85" : ""
                }`}
              >
                <div className="flex items-start gap-3.5 p-4 sm:p-5">
                  {/* One-click Fix Checkbox */}
                  <button
                    type="button"
                    onClick={() => void handleQuickToggleFixed(row)}
                    disabled={isBusy}
                    title={isFixed ? "Tandai belum fix" : "Centang sudah fix"}
                    aria-label={isFixed ? "Tandai belum fix" : "Centang sudah fix"}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                      isFixed
                        ? "border-[#38D996] bg-[#38D996] text-[#080F24] shadow-[0_0_12px_rgba(56,217,150,0.35)]"
                        : "border-[#263957] bg-[#080F24] text-transparent hover:border-[#38D996]/70"
                    }`}
                  >
                    {isBusy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#31C8FF]" />
                    ) : (
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    )}
                  </button>

                  {/* Main Bug Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : row.id)}
                        className="text-left"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#8496B7]">
                            #{row.id}
                          </span>
                          <h3
                            className={`text-sm font-semibold sm:text-[15px] ${
                              isFixed
                                ? "text-[#AAB9D4] line-through decoration-[#38D996]/70"
                                : "text-[#F5F8FF]"
                            }`}
                          >
                            {row.title}
                          </h3>
                        </div>
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${sevInfo.badgeClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${sevInfo.dotClass}`} />
                          {sevInfo.label}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusInfo.badgeClass}`}
                        >
                          {statusInfo.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : row.id)}
                          aria-label="Toggle bug details"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#263957] bg-[#080F24] text-[#AAB9D4] transition hover:border-[#31C8FF]/50 hover:text-[#F5F8FF]"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#AAB9D4]">
                      <span className="rounded-md border border-[#263957] bg-[#1B2B49]/70 px-2 py-0.5 font-medium text-[#F5F8FF]">
                        {row.category}
                      </span>
                      <span className="font-mono">{row.app_version}</span>
                      <span>•</span>
                      <span>{row.windows_version}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 opacity-75" />
                        {new Date(row.created_at).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      {(row.reporter_name || row.reporter_contact) && (
                        <>
                          <span>•</span>
                          <span className="text-[#31C8FF]">
                            {row.reporter_name || "Anonim"}
                            {row.reporter_contact ? ` (${row.reporter_contact})` : ""}
                          </span>
                        </>
                      )}
                      {row.fixed_in_version && (
                        <span className="rounded-md border border-[#38D996]/30 bg-[#38D996]/10 px-2 py-0.5 font-mono text-[10px] text-[#38D996]">
                          Fix: {row.fixed_in_version}
                        </span>
                      )}
                    </div>

                    {!isExpanded && (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#AAB9D4]">
                        {row.description}
                      </p>
                    )}

                    {/* Expanded Detail & Admin Controls */}
                    {isExpanded && (
                      <div className="mt-4 space-y-4 border-t border-[#263957] pt-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
                            Detail &amp; Langkah Reproduksi
                          </p>
                          <p className="mt-1.5 whitespace-pre-wrap rounded-xl border border-[#263957] bg-[#080F24] p-3.5 text-xs leading-relaxed text-[#F5F8FF]">
                            {row.description}
                          </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-12">
                          <div className="sm:col-span-4">
                            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
                              Status Bug
                            </label>
                            <select
                              value={row.status}
                              disabled={isBusy}
                              onChange={(e) =>
                                void updateStatus(row, e.target.value as BugReportStatus)
                              }
                              className="w-full rounded-xl border border-[#263957] bg-[#080F24] px-3 py-2 text-xs text-[#F5F8FF] focus:border-[#31C8FF] focus:outline-none"
                            >
                              <option value="open">Belum Fix (Open)</option>
                              <option value="in_progress">Sedang Dikerjakan</option>
                              <option value="fixed">Sudah Fix</option>
                              <option value="wont_fix">Ditutup / Won&apos;t Fix</option>
                            </select>
                          </div>

                          <div className="sm:col-span-3">
                            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
                              Fix di Versi
                            </label>
                            <input
                              type="text"
                              value={fixVerVal}
                              onChange={(e) =>
                                setFixVersionDrafts((prev) => ({
                                  ...prev,
                                  [row.id]: e.target.value,
                                }))
                              }
                              placeholder="v0.1.7"
                              className="w-full rounded-xl border border-[#263957] bg-[#080F24] px-3 py-2 font-mono text-xs text-[#F5F8FF] placeholder:text-[#8496B7] focus:border-[#31C8FF] focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-5">
                            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
                              Catatan Developer
                            </label>
                            <input
                              type="text"
                              value={noteVal}
                              onChange={(e) =>
                                setNoteDrafts((prev) => ({
                                  ...prev,
                                  [row.id]: e.target.value,
                                }))
                              }
                              placeholder="Misal: Sudah fix di branch main"
                              className="w-full rounded-xl border border-[#263957] bg-[#080F24] px-3 py-2 text-xs text-[#F5F8FF] placeholder:text-[#8496B7] focus:border-[#31C8FF] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => void handleDelete(row)}
                            disabled={isBusy}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF647C]/30 bg-[#FF647C]/10 px-3 py-1.5 text-xs font-semibold text-[#FF647C] transition hover:bg-[#FF647C]/20 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleSaveNotes(row)}
                            disabled={isBusy}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2878FF] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#4590FF] disabled:opacity-50"
                          >
                            {isBusy ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Save className="h-3.5 w-3.5" />
                            )}
                            Simpan Catatan
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
