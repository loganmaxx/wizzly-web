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
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
            Total Lisensi
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">{summary.total}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
            Aktif
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#38D996]">{summary.active}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
            Dicabut (Revoked)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-rose-400">{summary.revoked}</p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
            Total PC Aktif
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#31C8FF]">
            {summary.totalDevices}
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="surface-card rounded-3xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void fetchLicenses({ q: searchInput });
            }}
            className="flex w-full min-w-0 flex-1 items-center gap-2 sm:min-w-[220px]"
          >
            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8496B7]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari License Key, email, Order ID, atau catatan..."
                className="h-10 w-full rounded-xl border border-[#263957] bg-[#0B152E] pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#6B7FA1] focus:border-[#31C8FF]"
              />
            </div>
            <button
              type="submit"
              className="h-10 shrink-0 rounded-xl border border-[#263957] bg-[#111D38] px-3.5 text-xs font-semibold text-[#F5F8FF] transition hover:border-[#31C8FF]/60"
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
                    ? "bg-[#2878FF] text-white"
                    : "border border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:text-white"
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
              className="inline-flex items-center gap-1 rounded-xl border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-[#AAB9D4] transition hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-[#31C8FF]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Manual Key Generator Drawer */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateKeys}
            className="mt-4 rounded-2xl border border-[#263957] bg-[#0B152E] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-white">Buat License Key Manual</div>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="text-[#8496B7] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8496B7]">
                  Jumlah (1–20)
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={createCount}
                  onChange={(e) => setCreateCount(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#263957] bg-[#111D38] px-3 py-1.5 font-mono text-xs text-white outline-none focus:border-[#31C8FF]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8496B7]">
                  Tag (4 huruf, opsional)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={createTag}
                  onChange={(e) => setCreateTag(e.target.value.toUpperCase())}
                  placeholder="BETA / GIFT"
                  className="mt-1 w-full rounded-lg border border-[#263957] bg-[#111D38] px-3 py-1.5 font-mono text-xs uppercase text-white outline-none focus:border-[#31C8FF]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8496B7]">
                  Max PC
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={createMaxDevices}
                  onChange={(e) => setCreateMaxDevices(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#263957] bg-[#111D38] px-3 py-1.5 font-mono text-xs text-white outline-none focus:border-[#31C8FF]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8496B7]">
                  Email (opsional)
                </label>
                <input
                  type="email"
                  value={createEmail}
                  onChange={(e) => setCreateEmail(e.target.value)}
                  placeholder="user@email.com"
                  className="mt-1 w-full rounded-lg border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-white outline-none focus:border-[#31C8FF]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8496B7]">
                  Catatan (opsional)
                </label>
                <input
                  type="text"
                  value={createNote}
                  onChange={(e) => setCreateNote(e.target.value)}
                  placeholder="Reward / Giveaway"
                  className="mt-1 w-full rounded-lg border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-white outline-none focus:border-[#31C8FF]"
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
              <div className="mt-3 rounded-xl border border-[#38D996]/35 bg-[#38D996]/10 p-3">
                <div className="text-[11px] font-semibold text-[#38D996]">
                  Key baru siap disalin:
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {newlyCreatedKeys.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleCopy(k)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#38D996]/40 bg-[#0B152E] px-2.5 py-1 font-mono text-xs font-semibold text-white hover:border-[#38D996]"
                    >
                      <span>{k}</span>
                      {copiedKey === k ? (
                        <Check className="h-3 w-3 text-[#38D996]" />
                      ) : (
                        <Copy className="h-3 w-3 text-[#8496B7]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        )}

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {notice && (
          <div
            className={`mt-4 flex items-start gap-2 rounded-2xl border p-3.5 text-xs ${
              notice.type === "ok"
                ? "border-[#38D996]/35 bg-[#38D996]/12 text-[#38D996]"
                : "border-rose-500/35 bg-rose-500/12 text-rose-300"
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
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-[#AAB9D4]">
              <Loader2 className="h-4 w-4 animate-spin text-[#31C8FF]" />
              Memuat lisensi dari D1...
            </div>
          ) : licenses.length === 0 ? (
            <div className="rounded-2xl border border-[#263957] bg-[#0B152E]/60 py-10 text-center text-xs text-[#8496B7]">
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
                      : "border-[#263957] bg-[#0B152E]/75"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="font-mono text-sm font-bold tracking-wider text-white">
                          {lic.licenseKey}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(lic.licenseKey)}
                          title="Salin License Key"
                          className="inline-flex items-center gap-1 rounded-md border border-[#263957] bg-[#111D38] px-2 py-0.5 text-[10px] text-[#AAB9D4] hover:text-white"
                        >
                          {copiedKey === lic.licenseKey ? (
                            <>
                              <Check className="h-3 w-3 text-[#38D996]" />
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
                              ? "border border-rose-500/35 bg-rose-500/15 text-rose-300"
                              : "border border-[#38D996]/35 bg-[#38D996]/12 text-[#38D996]"
                          }`}
                        >
                          {isRevoked ? "Revoked" : "Active"}
                        </span>
                        <span className="rounded-full border border-[#263957] bg-[#111D38] px-2 py-0.5 font-mono text-[10px] text-[#31C8FF]">
                          {lic.devicesUsed}/{lic.maxDevices} PCs
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#8496B7]">
                        {lic.email && (
                          <span>
                            Email: <strong className="text-[#CBD5E1]">{lic.email}</strong>
                          </span>
                        )}
                        {lic.orderId && (
                          <span className="font-mono">
                            Order: <strong className="text-[#CBD5E1]">{lic.orderId}</strong>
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
                          className="inline-flex items-center gap-1 rounded-xl border border-[#263957] bg-[#111D38] px-2.5 py-1.5 text-[11px] font-medium text-[#AAB9D4] transition hover:border-[#31C8FF]/50 hover:text-white disabled:opacity-50"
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
                              className="rounded-xl border border-[#263957] px-2 py-1.5 text-[11px] text-[#8496B7] hover:text-white"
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
                            className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-400/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-400/20 disabled:opacity-50"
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
                          className="inline-flex items-center gap-1 rounded-xl border border-[#38D996]/35 bg-[#38D996]/12 px-2.5 py-1.5 text-[11px] font-semibold text-[#38D996] transition hover:bg-[#38D996]/20 disabled:opacity-50"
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
                            className="rounded-xl border border-[#263957] px-2 py-1.5 text-[11px] text-[#8496B7] hover:text-white"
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
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active Devices List */}
                  {lic.devices.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#263957]/70 pt-2.5">
                      {lic.devices.map((dev) => (
                        <span
                          key={dev.deviceId}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#263957] bg-[#111D38] px-2.5 py-1 text-[11px] text-[#CBD5E1]"
                        >
                          <Laptop className="h-3 w-3 text-[#31C8FF]" />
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
                            className="ml-0.5 rounded text-[#8496B7] hover:text-rose-400"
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
