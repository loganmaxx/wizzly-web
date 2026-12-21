"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  HelpCircle,
  KeyRound,
  Laptop,
  Loader2,
  Lock,
  Monitor,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WIZZLY_META } from "@/data/wizzlyData";
import { isValidLang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

const DEVICE_ID_RE = /^wzd_[a-f0-9]{16,64}$/i;
const LICENSE_KEY_RE = /^WIZZ-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

interface ActivateSuccessData {
  token: string;
  maskedKey: string;
  devicesUsed: number;
  maxDevices: number;
  deviceId: string;
}

function formatLicenseKeyInput(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
  const parts: string[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    parts.push(clean.slice(i, i + 4));
  }
  return parts.join("-");
}

const COPY = {
  id: {
    backToPro: "Kembali ke Wizzly Pro",
    badge: "Aktivasi via Browser",
    title: "Aktifkan Wizzly Pro di PC Kamu",
    subtitle:
      "Gunakan halaman ini jika aktivasi langsung di aplikasi Wizzly terblokir firewall, proxy, atau antivirus. Cepat, otomatis, dan 100% aman.",
    stepsHeading: "Cara Aktivasi (3 Langkah Mudah)",
    steps: [
      {
        num: "1",
        title: "Salin Device ID dari Wizzly",
        desc: "Buka Wizzly → Settings → Wizzly Pro, lalu klik Copy di samping Device ID (otomatis terisi jika kamu membuka halaman ini dari tombol di Wizzly).",
      },
      {
        num: "2",
        title: "Masukkan License Key & Buat Token",
        desc: "Isi License Key WIZZ-XXXX-XXXX-XXXX kamu di form bawah, lalu klik tombol Buat Token Aktivasi.",
      },
      {
        num: "3",
        title: "Copy & Paste Token ke Wizzly",
        desc: "Salin kode token (wzp1...) yang muncul, kembali ke Wizzly → Settings → Wizzly Pro, paste ke kolom redeem yang sama, lalu klik Redeem.",
      },
    ],
    formTitle: "Formulir Aktivasi Lisensi",
    formSubtitle: "Token dibuat langsung oleh server lisensi resmi dan dikunci khusus ke PC kamu.",
    keyLabel: "License Key",
    keyPlaceholder: "WIZZ-XXXX-XXXX-XXXX",
    keyHint: "Cek email pembelian atau riwayat order kamu di halaman Wizzly Pro.",
    deviceLabel: "Device ID",
    devicePlaceholder: "wzd_xxxxxxxxxxxxxxxx...",
    deviceAutoFilled: "Terisi otomatis dari Wizzly",
    deviceHint: "Ditemukan di Wizzly → Settings → Wizzly Pro → baris Device ID.",
    deviceNameLabel: "Nama PC (opsional)",
    deviceNamePlaceholder: "Contoh: Laptop Kerja / PC Rumah",
    submitIdle: "Buat Token Aktivasi",
    submitLoading: "Memverifikasi lisensi...",
    securityNote:
      "License key tidak disimpan di URL. Token ditandatangani Ed25519 dan hanya bisa dipakai di Device ID ini.",
    resultTitle: "Token Aktivasi Siap Dipakai!",
    resultSubtitle: "Lisensi berhasil terverifikasi untuk perangkat ini.",
    slotLabel: "Slot perangkat terpakai",
    tokenLabel: "Token Aktivasi (wzp1...)",
    copyBtn: "Salin Token",
    copiedBtn: "Tersalin!",
    finalStepTitle: "Langkah Terakhir di Aplikasi Wizzly:",
    finalSteps: [
      "Klik tombol Salin Token di atas.",
      "Buka kembali aplikasi Wizzly → Settings → tab Wizzly Pro.",
      "Paste token ke kotak Redeem License Key (kotak yang sama untuk memasukkan key), lalu klik Redeem.",
      "Selesai! Wizzly Pro langsung aktif di PC kamu.",
    ],
    activateAnother: "Aktifkan perangkat lain",
    faqHeading: "Pertanyaan Umum",
    faqs: [
      {
        q: "Kenapa aktivasi langsung di aplikasi bisa gagal padahal internet lancar?",
        a: "Di sebagian PC Windows, antivirus, VPN, proxy jaringan, atau aturan TLS Windows bisa memblokir koneksi langsung dari aplikasi desktop. Karena browser kamu bisa mengakses wizzly.web.id, halaman ini memproses aktivasi lewat browser lalu memberikan token resmi untuk ditempel ke Wizzly.",
      },
      {
        q: "Apakah cara ini aman? Bisakah tokennya dipakai di PC lain?",
        a: "100% aman dan identik dengan aktivasi langsung. Token ditandatangani secara kriptografi (Ed25519) oleh server dan dikunci permanen ke Device ID PC tersebut. Jika dipaste di PC lain, Wizzly akan otomatis menolaknya, dan slot lisensi tetap terhitung normal (maks. 2 PC).",
      },
      {
        q: "Masih kendala atau slot PC penuh?",
        a: "Kamu bisa menonaktifkan PC lama dari Wizzly di PC lama tersebut, atau hubungi kami lewat Telegram / Email di bawah dengan menyertakan email pembelian.",
      },
    ],
    needHelp: "Butuh bantuan lebih lanjut?",
    contactTelegram: "Hubungi via Telegram",
    reportIssue: "Laporkan Masalah",
    errors: {
      invalidKey: "Format License Key tidak valid. Gunakan format WIZZ-XXXX-XXXX-XXXX.",
      invalidDevice:
        "Format Device ID tidak valid. Harus diawali wzd_ (salin langsung dari Settings → Wizzly Pro di aplikasi Wizzly).",
      keyNotFound: "License key tidak ditemukan. Pastikan tidak ada salah ketik.",
      keyRevoked: "License key ini sudah dinonaktifkan (revoked).",
      deviceLimit: (used?: number, max?: number) =>
        `Semua slot perangkat (${used ?? max ?? 2}/${max ?? 2} PC) sudah terpakai. Nonaktifkan salah satu PC lama dulu, atau hubungi support.`,
      serverNotConfigured: "Server lisensi sedang dalam pemeliharaan. Coba beberapa menit lagi.",
      network: "Tidak dapat terhubung ke server lisensi. Periksa koneksi internet kamu lalu coba lagi.",
      unknown: "Aktivasi gagal. Periksa kembali key dan Device ID kamu lalu coba lagi.",
    },
  },
  en: {
    backToPro: "Back to Wizzly Pro",
    badge: "Browser Activation",
    title: "Activate Wizzly Pro on Your PC",
    subtitle:
      "Use this page if direct activation inside Wizzly is blocked by a local firewall, proxy, VPN, or antivirus. Fast, automatic, and 100% secure.",
    stepsHeading: "How to Activate (3 Simple Steps)",
    steps: [
      {
        num: "1",
        title: "Copy Your Device ID from Wizzly",
        desc: "Open Wizzly → Settings → Wizzly Pro and click Copy next to Device ID (auto-filled if you opened this page from Wizzly).",
      },
      {
        num: "2",
        title: "Enter License Key & Generate Token",
        desc: "Paste your WIZZ-XXXX-XXXX-XXXX license key below and click Generate Activation Token.",
      },
      {
        num: "3",
        title: "Copy & Paste Token into Wizzly",
        desc: "Copy the generated wzp1... token, return to Wizzly → Settings → Wizzly Pro, paste it into the same Redeem box, and click Redeem.",
      },
    ],
    formTitle: "License Activation Form",
    formSubtitle: "Your token is signed live by the official license server and locked strictly to your PC.",
    keyLabel: "License Key",
    keyPlaceholder: "WIZZ-XXXX-XXXX-XXXX",
    keyHint: "Found in your purchase receipt email or order recovery on the Wizzly Pro page.",
    deviceLabel: "Device ID",
    devicePlaceholder: "wzd_xxxxxxxxxxxxxxxx...",
    deviceAutoFilled: "Auto-filled from Wizzly",
    deviceHint: "Found in Wizzly → Settings → Wizzly Pro → Device ID.",
    deviceNameLabel: "PC Name (optional)",
    deviceNamePlaceholder: "e.g. Work Laptop / Home PC",
    submitIdle: "Generate Activation Token",
    submitLoading: "Verifying license...",
    securityNote:
      "Your license key is never placed in the URL. The token is Ed25519-signed and works only on this Device ID.",
    resultTitle: "Activation Token Ready!",
    resultSubtitle: "Your license has been verified and activated for this PC.",
    slotLabel: "Device slots used",
    tokenLabel: "Activation Token (wzp1...)",
    copyBtn: "Copy Token",
    copiedBtn: "Copied!",
    finalStepTitle: "Final Step Inside Wizzly:",
    finalSteps: [
      "Click Copy Token above.",
      "Switch back to Wizzly → Settings → Wizzly Pro.",
      "Paste the token into the same Redeem License Key input box and click Redeem.",
      "Done! Wizzly Pro unlocks immediately on your PC.",
    ],
    activateAnother: "Activate another device",
    faqHeading: "Frequently Asked Questions",
    faqs: [
      {
        q: "Why did direct activation fail inside the app even though I'm online?",
        a: "On some Windows setups, local antivirus software, VPNs, corporate proxies, or Windows TLS rules block desktop apps from reaching the license API. Because your browser can reach wizzly.web.id, this page completes activation safely in your browser and gives you a signed token to paste into Wizzly.",
      },
      {
        q: "Is this secure? Can the token be reused on another PC?",
        a: "100% secure and identical to direct activation. Every token is cryptographically signed (Ed25519) and locked to that exact Device ID. Pasting it on any other PC is automatically rejected, and your normal device slot limit (up to 2 PCs) still applies.",
      },
      {
        q: "Still stuck or out of device slots?",
        a: "Deactivate Wizzly Pro on an older PC first, or reach out via Telegram or email below with your purchase email.",
      },
    ],
    needHelp: "Still need help?",
    contactTelegram: "Contact on Telegram",
    reportIssue: "Report an Issue",
    errors: {
      invalidKey: "Invalid license key format. Use WIZZ-XXXX-XXXX-XXXX.",
      invalidDevice:
        "Invalid Device ID format. It must start with wzd_ (copy it from Settings → Wizzly Pro inside Wizzly).",
      keyNotFound: "License key not found. Please double-check for typos.",
      keyRevoked: "This license key has been revoked.",
      deviceLimit: (used?: number, max?: number) =>
        `All device slots (${used ?? max ?? 2}/${max ?? 2} PCs) are currently in use. Deactivate an older PC first or contact support.`,
      serverNotConfigured: "License server is temporarily unavailable. Please try again shortly.",
      network: "Could not reach the license server. Check your internet connection and try again.",
      unknown: "Activation failed. Please verify your key and Device ID and try again.",
    },
  },
} as const;

export function ProActivatePage() {
  const { lang, setLang } = useSiteLang("en");
  const isId = lang === "id";
  const t = isId ? COPY.id : COPY.en;

  const [licenseKey, setLicenseKey] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [deviceName, setDeviceName] = useState("");
  const [autoFilledDevice, setAutoFilledDevice] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ActivateSuccessData | null>(null);
  const [copied, setCopied] = useState(false);

  const resultCardRef = useRef<HTMLDivElement | null>(null);
  const keyInputRef = useRef<HTMLInputElement | null>(null);

  // Read optional ?deviceId= and ?lang= query params on client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang")?.trim().toLowerCase();
      if (qLang && isValidLang(qLang)) {
        setLang(qLang);
      }

      const qDeviceId = params.get("deviceId")?.trim();
      if (qDeviceId) {
        setDeviceId(qDeviceId);
        if (DEVICE_ID_RE.test(qDeviceId)) {
          setAutoFilledDevice(true);
          // Focus license key field right away for smooth UX
          setTimeout(() => keyInputRef.current?.focus(), 60);
        }
      }
    } catch {
      // Ignore malformed URL params
    }
  }, [setLang]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanKey = formatLicenseKeyInput(licenseKey);
    const cleanDevice = deviceId.trim().toLowerCase();
    const cleanName = deviceName.trim().slice(0, 80) || "Browser Activation";

    if (!LICENSE_KEY_RE.test(cleanKey)) {
      setErrorMsg(t.errors.invalidKey);
      return;
    }
    if (!DEVICE_ID_RE.test(cleanDevice)) {
      setErrorMsg(t.errors.invalidDevice);
      return;
    }

    setSubmitting(true);
    setResult(null);
    setCopied(false);

    try {
      const res = await fetch("/api/license/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: cleanKey,
          deviceId: cleanDevice,
          deviceName: cleanName,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        token?: string;
        maskedKey?: string;
        devicesUsed?: number;
        maxDevices?: number;
      } | null;

      if (!res.ok || !data?.ok || !data.token) {
        const code = data?.code ?? "";
        if (code === "invalid_key_format") {
          setErrorMsg(t.errors.invalidKey);
        } else if (code === "invalid_device_id") {
          setErrorMsg(t.errors.invalidDevice);
        } else if (code === "key_not_found") {
          setErrorMsg(t.errors.keyNotFound);
        } else if (code === "key_revoked") {
          setErrorMsg(t.errors.keyRevoked);
        } else if (code === "device_limit_reached") {
          setErrorMsg(t.errors.deviceLimit(data?.devicesUsed, data?.maxDevices));
        } else if (code === "server_not_configured" || code === "db_schema_missing") {
          setErrorMsg(t.errors.serverNotConfigured);
        } else {
          setErrorMsg(data?.message || t.errors.unknown);
        }
        return;
      }

      setResult({
        token: data.token,
        maskedKey: data.maskedKey || cleanKey,
        devicesUsed: data.devicesUsed ?? 1,
        maxDevices: data.maxDevices ?? 2,
        deviceId: cleanDevice,
      });

      setTimeout(() => {
        resultCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    } catch {
      setErrorMsg(t.errors.network);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyToken = async () => {
    if (!result?.token) return;
    try {
      await navigator.clipboard.writeText(result.token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for non-secure / restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = result.token;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleReset = () => {
    setResult(null);
    setErrorMsg(null);
    setCopied(false);
    setLicenseKey("");
    setTimeout(() => keyInputRef.current?.focus(), 40);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="hero-atmosphere bg-architectural-grid relative pb-20 pt-8 sm:pt-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Back link */}
          <div className="mb-6">
            <Link
              href="/pro"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.backToPro}
            </Link>
          </div>

          {/* Hero Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-3 py-1 text-xs font-semibold text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
              <Sparkles className="h-3.5 w-3.5" />
              {t.badge}
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          {/* 3-Step Visual Guide */}
          <section className="mt-8">
            <p className="mb-3 text-center font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.stepsHeading}
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {t.steps.map((step) => (
                <div
                  key={step.num}
                  className="surface-card flex flex-col rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2878FF]/14 font-mono text-xs font-bold text-[#2878FF] dark:bg-[#31C8FF]/16 dark:text-[#31C8FF]">
                      {step.num}
                    </span>
                    <h2 className="text-xs font-bold leading-snug text-[var(--text-primary)] sm:text-[13px]">
                      {step.title}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Main Activation Card */}
          <section className="surface-card mt-6 rounded-3xl p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  <KeyRound className="h-4.5 w-4.5 text-[#2878FF] dark:text-[#31C8FF]" />
                  {t.formTitle}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {t.formSubtitle}
                </p>
              </div>
              <ShieldCheck className="hidden h-6 w-6 shrink-0 text-[#159B68] dark:text-[#38D996] sm:block" />
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* License Key */}
              <div>
                <label
                  htmlFor="wizzly-license-key"
                  className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]"
                >
                  <span>{t.keyLabel}</span>
                  <span className="font-mono text-[10px] font-medium text-[var(--text-muted)]">
                    WIZZ-XXXX-XXXX-XXXX
                  </span>
                </label>
                <input
                  ref={keyInputRef}
                  id="wizzly-license-key"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={licenseKey}
                  onChange={(e) => {
                    setLicenseKey(formatLicenseKeyInput(e.target.value));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={t.keyPlaceholder}
                  disabled={submitting}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 font-mono text-sm font-semibold tracking-wider text-[var(--text-primary)] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none focus:ring-2 focus:ring-[#2878FF]/20 dark:focus:border-[#31C8FF] dark:focus:ring-[#31C8FF]/20"
                />
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{t.keyHint}</p>
              </div>

              {/* Device ID */}
              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="wizzly-device-id"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Monitor className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    {t.deviceLabel}
                  </label>
                  {autoFilledDevice && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-2 py-0.5 text-[10px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                      <CheckCircle2 className="h-3 w-3" />
                      {t.deviceAutoFilled}
                    </span>
                  )}
                </div>
                <input
                  id="wizzly-device-id"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={deviceId}
                  onChange={(e) => {
                    setDeviceId(e.target.value);
                    setAutoFilledDevice(false);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={t.devicePlaceholder}
                  disabled={submitting}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none focus:ring-2 focus:ring-[#2878FF]/20 dark:focus:border-[#31C8FF] dark:focus:ring-[#31C8FF]/20 sm:text-[13px]"
                />
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{t.deviceHint}</p>
              </div>

              {/* Optional PC Name */}
              <div>
                <label
                  htmlFor="wizzly-device-name"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <Laptop className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  {t.deviceNameLabel}
                </label>
                <input
                  id="wizzly-device-name"
                  type="text"
                  maxLength={80}
                  value={deviceName}
                  onChange={(e) => setDeviceName(e.target.value)}
                  placeholder={t.deviceNamePlaceholder}
                  disabled={submitting}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none focus:ring-2 focus:ring-[#2878FF]/20 dark:focus:border-[#31C8FF] dark:focus:ring-[#31C8FF]/20 sm:text-sm"
                />
              </div>

              {/* Error Banner */}
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#DC405B]/30 bg-[#DC405B]/10 p-3.5 text-xs leading-relaxed text-[#B9223E] dark:border-[#FF647C]/35 dark:bg-[#FF647C]/12 dark:text-[#FF8C9E]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="wizzly-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.submitLoading}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>{t.submitIdle}</span>
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--text-muted)]">
                <Lock className="h-3 w-3 shrink-0" />
                <span>{t.securityNote}</span>
              </p>
            </form>
          </section>

          {/* Generated Token Result Card */}
          {result && (
            <section
              ref={resultCardRef}
              className="mt-6 rounded-3xl border border-[#159B68]/35 bg-[#159B68]/[0.06] p-5 shadow-[0_18px_50px_-24px_rgba(21,155,104,0.35)] dark:border-[#38D996]/35 dark:bg-[#38D996]/[0.08] sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#159B68]/15 text-[#159B68] dark:bg-[#38D996]/18 dark:text-[#38D996]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {t.resultTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {t.resultSubtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {result.maskedKey}
                  </span>
                  <span className="rounded-full border border-[#159B68]/30 bg-[#159B68]/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/14 dark:text-[#38D996]">
                    {t.slotLabel}: {result.devicesUsed}/{result.maxDevices} PC
                  </span>
                </div>
              </div>

              {/* Token Output + Copy */}
              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="wizzly-token-output"
                    className="text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {t.tokenLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleCopyToken}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition active:scale-[0.98] ${
                      copied
                        ? "bg-[#159B68] text-white dark:bg-[#38D996] dark:text-[#080F24]"
                        : "wizzly-btn-primary"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{t.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  id="wizzly-token-output"
                  readOnly
                  rows={4}
                  value={result.token}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full resize-none rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:border-[#159B68] focus:outline-none dark:focus:border-[#38D996]"
                />
              </div>

              {/* Final Step Checklist */}
              <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-4">
                <p className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                  <ClipboardCheck className="h-4 w-4 text-[#2878FF] dark:text-[#31C8FF]" />
                  {t.finalStepTitle}
                </p>
                <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {t.finalSteps.map((stepText, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#2878FF]/12 font-mono text-[10px] font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                        {idx + 1}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--text-primary)]"
                >
                  {t.activateAnother}
                </button>
              </div>
            </section>
          )}

          {/* FAQ Section */}
          <section className="mt-10">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <HelpCircle className="h-4 w-4 text-[#2878FF] dark:text-[#31C8FF]" />
              {t.faqHeading}
            </h2>
            <div className="space-y-3">
              {t.faqs.map((item, idx) => (
                <div key={idx} className="surface-card rounded-2xl p-4 sm:p-5">
                  <h3 className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                    {item.q}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            {/* Support Footer Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-4 py-3.5 text-xs">
              <span className="font-medium text-[var(--text-secondary)]">{t.needHelp}</span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={WIZZLY_META.donation.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-3 py-1 font-semibold text-[#2878FF] transition hover:bg-[#2878FF]/18 dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]"
                >
                  {t.contactTelegram}
                </a>
                <Link
                  href="/bug-report"
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {t.reportIssue}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
