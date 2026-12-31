"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Laptop,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  Unlink,
  X,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";

interface AdminDeviceItem {
  deviceId: string;
  deviceName: string | null;
  activatedAt: number;
  lastSeenAt: number;
}

interface AdminLicenseItem {
  licenseKey: string;
  status: string;
  maxDevices: number;
  devicesUsed: number;
  devices: AdminDeviceItem[];
  email: string | null;
  orderId: string | null;
  note: string | null;
  createdAt: number;
}

interface AdminLicenseSummary {
  total: number;
  active: number;
  revoked: number;
  totalDevices: number;
}

interface LicensesApiResponse {
  ok: boolean;
  message?: string;
  summary?: AdminLicenseSummary;
  licenses?: AdminLicenseItem[];
  keys?: string[];
}

function formatDate(unixSecs: number): string {
  if (!unixSecs) return "-";
  return new Date(unixSecs * 1000).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ProLicenseManager() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [summary, setSummary] = useState<AdminLicenseSummary>({
    total: 0,
    active: 0,
    revoked: 0,
    totalDevices: 0,
  });
  const [licenses, setLicenses] = useState<AdminLicenseItem[]>([]);

  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "revoked">("all");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Two-step inline confirmation for destructive actions
  const [confirmAction, setConfirmAction] = useState<{
    licenseKey: string;
    action: "revoke" | "delete";
  } | null>(null);

  // Manual key creation panel
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createCount, setCreateCount] = useState("1");
  const [createTag, setCreateTag] = useState("BETA");
  const [createMaxDevices, setCreateMaxDevices] = useState("2");
  const [createEmail, setCreateEmail] = useState("");
  const [createNote, setCreateNote] = useState("");
  const [newlyCreatedKeys, setNewlyCreatedKeys] = useState<string[]>([]);

  const getAuthToken = useCallback(async (): Promise<string | null> => {
    const supabase = getSupabaseClient();
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  }, []);

  const fetchLicenses = useCallback(
    async (opts?: { q?: string; status?: "all" | "active" | "revoked" }) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const token = await getAuthToken();
        if (!token) {
          setErrorMsg("Sesi admin tidak ditemukan. Silakan login ulang.");
          return;
        }

        const params = new URLSearchParams();
        const qVal = (opts?.q ?? searchInput).trim();
        const stVal = opts?.status ?? statusFilter;
        if (qVal) params.set("q", qVal);
        if (stVal !== "all") params.set("status", stVal);

        const res = await fetch(`/api/admin/licenses?${params.toString()}`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = (await res.json().catch(() => null)) as LicensesApiResponse | null;
        if (!res.ok || !data?.ok) {
          setErrorMsg(
            data?.message ||
              "Gagal memuat daftar lisensi dari Cloudflare D1. Pastikan wizzly-web sudah di-deploy."
          );
          return;
        }

        if (data.summary) setSummary(data.summary);
        setLicenses(data.licenses ?? []);
      } catch {
        setErrorMsg(
          "Endpoint /api/admin/licenses belum dapat dijangkau (normal saat next dev lokal)."
        );
      } finally {
        setLoading(false);
      }
    },
    [getAuthToken, searchInput, statusFilter]
  );

  useEffect(() => {
    void fetchLicenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleCopy = (key: string) => {
    navigator.clipboard?.writeText(key).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const runLicenseAction = async (payload: {
    action: "revoke" | "restore" | "reset_devices" | "delete";
    licenseKey: string;
    deviceId?: string;
  }) => {
    setBusyKey(payload.licenseKey);
    setNotice(null);
    setConfirmAction(null);
    try {
      const token = await getAuthToken();
      if (!token) {
        setNotice({ type: "err", text: "Sesi admin berakhir. Login ulang dulu." });
        return;
      }

      const res = await fetch("/api/admin/licenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as LicensesApiResponse | null;
      if (!res.ok || !data?.ok) {
        setNotice({
          type: "err",
          text: data?.message || `Gagal menjalankan aksi ${payload.action}.`,
        });
        return;
      }

      const msgMap: Record<typeof payload.action, string> = {
        revoke: `Lisensi ${payload.licenseKey} berhasil di-terminate (dicabut) dan semua PC dilepas.`,
        restore: `Lisensi ${payload.licenseKey} diaktifkan kembali.`,
        reset_devices: payload.deviceId
          ? `1 perangkat dilepas dari lisensi ${payload.licenseKey}.`
          : `Semua perangkat dilepas dari lisensi ${payload.licenseKey}.`,
        delete: `Lisensi ${payload.licenseKey} dihapus permanen dari database.`,
      };
      setNotice({ type: "ok", text: msgMap[payload.action] });
      await fetchLicenses();
    } catch {
      setNotice({ type: "err", text: "Gagal menghubungi server." });
    } finally {
      setBusyKey(null);
    }
  };

  const handleCreateKeys = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setNotice(null);
    setNewlyCreatedKeys([]);
    try {
      const token = await getAuthToken();
      if (!token) {
        setNotice({ type: "err", text: "Sesi admin berakhir." });
        return;
      }

      const res = await fetch("/api/admin/licenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: "create",
          count: Number(createCount) || 1,
          tag: createTag.trim() || undefined,
          maxDevices: Number(createMaxDevices) || 2,
          email: createEmail.trim() || undefined,
          note: createNote.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as LicensesApiResponse | null;
      if (!res.ok || !data?.ok || !data.keys?.length) {
        setNotice({
          type: "err",
          text: data?.message || "Gagal membuat license key baru.",
        });
        return;
      }

      setNewlyCreatedKeys(data.keys);
      setNotice({
        type: "ok",
        text: `${data.keys.length} license key baru berhasil dibuat & tersimpan di D1!`,
      });
      setCreateEmail("");
      setCreateNote("");
      await fetchLicenses();
    } catch {
      setNotice({ type: "err", text: "Gagal menghubungi /api/admin/licenses." });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Summary Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Total Lisensi
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#10204A] dark:text-white">{summary.total}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Aktif
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{summary.active}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Dicabut (Revoked)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">{summary.revoked}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#8E8E99]">
            Total PC Aktif
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#1557E6] dark:text-[#FFD24A]">
            {summary.totalDevices}
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="surface-card rounded-[28px] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void fetchLicenses({ q: searchInput });
            }}
            className="flex w-full min-w-0 flex-1 items-center gap-2 sm:min-w-[220px]"
          >
            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B] dark:text-[#8E8E99]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari License Key, email, Order ID, atau catatan..."
                className="h-10 w-full rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] pl-9 pr-3 text-base text-[#10204A] dark:text-white outline-none placeholder:text-[#8894B0] dark:text-[#71717A] focus:border-[#1557E6] dark:focus:border-[#FFD24A] sm:text-xs"
              />
            </div>
            <button
              type="submit"
              className="h-10 shrink-0 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3.5 text-xs font-semibold text-[#10204A] dark:text-[#FAFAFA] transition hover:border-[#1557E6] dark:border-[#FFD24A]/60"
            >
              Cari
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "active", "revoked"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                  statusFilter === st
                    ? "bg-[#1557E6] text-white"
                    : "border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                }`}
              >
                {st === "all" ? "Semua" : st === "active" ? "Aktif" : "Dicabut"}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Buat Key
            </button>

            <button
              type="button"
              onClick={() => void fetchLicenses()}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-xs text-[#5A6785] dark:text-[#A1A1AA] transition hover:text-[#10204A] dark:hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-[#1557E6] dark:text-[#FFD24A]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Manual Key Generator Drawer */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateKeys}
            className="mt-4 rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#10204A] dark:text-white">Buat License Key Manual</div>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="text-[#64748B] dark:text-[#8E8E99] hover:text-[#10204A] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#8E8E99]">
                  Jumlah (1–20)
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={createCount}
                  onChange={(e) => setCreateCount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 font-mono text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#8E8E99]">
                  Tag (4 huruf, opsional)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={createTag}
                  onChange={(e) => setCreateTag(e.target.value.toUpperCase())}
                  placeholder="BETA / GIFT"
                  className="mt-1 w-full rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 font-mono text-xs uppercase text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#8E8E99]">
                  Max PC
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={createMaxDevices}
                  onChange={(e) => setCreateMaxDevices(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 font-mono text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#8E8E99]">
                  Email (opsional)
                </label>
                <input
                  type="email"
                  value={createEmail}
                  onChange={(e) => setCreateEmail(e.target.value)}
                  placeholder="user@email.com"
                  className="mt-1 w-full rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#64748B] dark:text-[#8E8E99]">
                  Catatan (opsional)
                </label>
                <input
                  type="text"
                  value={createNote}
                  onChange={(e) => setCreateNote(e.target.value)}
                  placeholder="Reward / Giveaway"
                  className="mt-1 w-full rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-3 py-1.5 text-xs text-[#10204A] dark:text-white outline-none focus:border-[#1557E6] dark:focus:border-[#FFD24A]"
                />
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={creating}
                className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold disabled:opacity-55"
              >
                {creating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <KeyRound className="h-3.5 w-3.5" />
                )}
                Generate & Simpan ke D1
              </button>
            </div>

            {newlyCreatedKeys.length > 0 && (
              <div className="mt-3 rounded-xl border border-emerald-500/35 dark:border-emerald-400/35 bg-emerald-500/10 dark:bg-emerald-500/12 p-3">
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  Key baru siap disalin:
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {newlyCreatedKeys.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleCopy(k)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 dark:border-emerald-400/35 bg-[#F6F7FB] dark:bg-[#09090B] px-2.5 py-1 font-mono text-xs font-semibold text-[#10204A] dark:text-white hover:border-[#38D996]"
                    >
                      <span>{k}</span>
                      {copiedKey === k ? (
                        <Check className="h-3 w-3 text-emerald-700 dark:text-emerald-300" />
                      ) : (
                        <Copy className="h-3 w-3 text-[#64748B] dark:text-[#8E8E99]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        )}

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {notice && (
          <div
            className={`mt-4 flex items-start gap-2 rounded-2xl border p-3.5 text-xs ${
              notice.type === "ok"
                ? "border-emerald-500/35 dark:border-emerald-400/35 bg-[#38D996]/12 text-emerald-700 dark:text-emerald-300"
                : "border-rose-500/35 bg-rose-500/12 text-rose-700 dark:text-rose-300"
            }`}
          >
            {notice.type === "ok" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* License Rows */}
        <div className="mt-5 space-y-3">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-[#5A6785] dark:text-[#A1A1AA]">
              <Loader2 className="h-4 w-4 animate-spin text-[#1557E6] dark:text-[#FFD24A]" />
              Memuat lisensi dari D1...
            </div>
          ) : licenses.length === 0 ? (
            <div className="rounded-2xl border border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB]/70 dark:bg-[#09090B]/60 py-10 text-center text-xs text-[#64748B] dark:text-[#8E8E99]">
              Belum ada license key yang cocok dengan filter ini.
            </div>
          ) : (
            licenses.map((lic) => {
              const isBusy = busyKey === lic.licenseKey;
              const isRevoked = lic.status !== "active";
              const isConfirmingRevoke =
                confirmAction?.licenseKey === lic.licenseKey && confirmAction.action === "revoke";
              const isConfirmingDelete =
                confirmAction?.licenseKey === lic.licenseKey && confirmAction.action === "delete";

              return (
                <div
                  key={lic.licenseKey}
                  className={`rounded-2xl border p-4 transition ${
                    isRevoked
                      ? "border-rose-500/25 bg-rose-500/5"
                      : "border-[var(--band-border)] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#09090B]/75"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="break-all font-mono text-sm font-bold tracking-wider text-[#10204A] dark:text-white">
                          {lic.licenseKey}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(lic.licenseKey)}
                          title="Salin License Key"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2 py-0.5 text-[10px] text-[#5A6785] dark:text-[#A1A1AA] hover:text-[#10204A] dark:hover:text-white"
                        >
                          {copiedKey === lic.licenseKey ? (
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
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            isRevoked
                              ? "border border-rose-500/35 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                              : "border border-emerald-500/35 dark:border-emerald-400/35 bg-[#38D996]/12 text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {isRevoked ? "Revoked" : "Active"}
                        </span>
                        <span className="rounded-full border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2 py-0.5 font-mono text-[10px] text-[#1557E6] dark:text-[#FFD24A]">
                          {lic.devicesUsed}/{lic.maxDevices} PCs
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B] dark:text-[#8E8E99]">
                        {lic.email && (
                          <span>
                            Email: <strong className="text-[#334155] dark:text-[#D4D4D8]">{lic.email}</strong>
                          </span>
                        )}
                        {lic.orderId && (
                          <span className="font-mono">
                            Order: <strong className="text-[#334155] dark:text-[#D4D4D8]">{lic.orderId}</strong>
                          </span>
                        )}
                        {lic.note && <span>Catatan: {lic.note}</span>}
                        <span>Dibuat: {formatDate(lic.createdAt)}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {lic.devicesUsed > 0 && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void runLicenseAction({
                              action: "reset_devices",
                              licenseKey: lic.licenseKey,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-xl border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2.5 py-1.5 text-[11px] font-medium text-[#5A6785] dark:text-[#A1A1AA] transition hover:border-[#1557E6]/50 dark:hover:border-[#FFD24A]/50 hover:text-[#10204A] dark:hover:text-white disabled:opacity-50"
                        >
                          <Unlink className="h-3 w-3" />
                          Reset PC
                        </button>
                      )}

                      {!isRevoked ? (
                        isConfirmingRevoke ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void runLicenseAction({
                                  action: "revoke",
                                  licenseKey: lic.licenseKey,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-2.5 py-1.5 text-[11px] font-bold text-slate-950 transition hover:bg-amber-400"
                            >
                              Yakin Cabut?
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmAction(null)}
                              className="rounded-xl border border-[var(--band-border)] dark:border-white/10 px-2 py-1.5 text-[11px] text-[#64748B] dark:text-[#8E8E99] hover:text-[#10204A] dark:hover:text-white"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              setConfirmAction({ licenseKey: lic.licenseKey, action: "revoke" })
                            }
                            className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-400/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-200 transition hover:bg-amber-400/20 disabled:opacity-50"
                          >
                            <Ban className="h-3 w-3" />
                            Terminate
                          </button>
                        )
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void runLicenseAction({
                              action: "restore",
                              licenseKey: lic.licenseKey,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/35 dark:border-emerald-400/35 bg-[#38D996]/12 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 transition hover:bg-[#38D996]/20 disabled:opacity-50"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Aktifkan Lagi
                        </button>
                      )}

                      {isConfirmingDelete ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              void runLicenseAction({
                                action: "delete",
                                licenseKey: lic.licenseKey,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-rose-500"
                          >
                            Hapus Permanen?
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmAction(null)}
                            className="rounded-xl border border-[var(--band-border)] dark:border-white/10 px-2 py-1.5 text-[11px] text-[#64748B] dark:text-[#8E8E99] hover:text-[#10204A] dark:hover:text-white"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            setConfirmAction({ licenseKey: lic.licenseKey, action: "delete" })
                          }
                          title="Hapus permanen dari D1"
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active Devices List */}
                  {lic.devices.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--band-border)] dark:border-white/10/70 pt-2.5">
                      {lic.devices.map((dev) => (
                        <span
                          key={dev.deviceId}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--band-border)] dark:border-white/10 bg-white dark:bg-[#111115] px-2.5 py-1 text-[11px] text-[#334155] dark:text-[#D4D4D8]"
                        >
                          <Laptop className="h-3 w-3 text-[#1557E6] dark:text-[#FFD24A]" />
                          <span>{dev.deviceName || `${dev.deviceId.slice(0, 12)}…`}</span>
                          <button
                            type="button"
                            disabled={isBusy}
                            title="Lepas perangkat ini"
                            onClick={() =>
                              void runLicenseAction({
                                action: "reset_devices",
                                licenseKey: lic.licenseKey,
                                deviceId: dev.deviceId,
                              })
                            }
                            className="ml-0.5 rounded text-[#64748B] dark:text-[#8E8E99] hover:text-rose-600 dark:hover:text-rose-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
