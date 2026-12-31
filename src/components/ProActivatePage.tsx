"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Copy,
  KeyRound,
  Laptop,
  Loader2,
  Lock,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import { getProActivateCopy } from "@/components/proActivateCopy";
import { isValidLang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

const TELEGRAM_GROUP_URL = "https://t.me/wizzlyapp";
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

export function ProActivatePage() {
  const { lang, setLang } = useSiteLang("en");
  const t = getProActivateCopy(lang);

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
        if (code === "invalid_key_format") setErrorMsg(t.errors.invalidKey);
        else if (code === "invalid_device_id") setErrorMsg(t.errors.invalidDevice);
        else if (code === "key_not_found") setErrorMsg(t.errors.keyNotFound);
        else if (code === "key_revoked") setErrorMsg(t.errors.keyRevoked);
        else if (code === "device_limit_reached")
          setErrorMsg(t.errors.deviceLimit(data?.devicesUsed, data?.maxDevices));
        else if (code === "server_not_configured" || code === "db_schema_missing")
          setErrorMsg(t.errors.serverNotConfigured);
        else setErrorMsg(data?.message || t.errors.unknown);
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
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <SubpageHero
        title={
          <>
            {t.titleBefore}
            <span className="mt-1 inline-block rounded-2xl bg-[#10204A] px-3.5 py-0.5 text-[#FFD24A] dark:bg-white dark:text-[#09090B] sm:mt-0">
              {t.titleHighlight}
            </span>
          </>
        }
        subtitle={t.subtitle}
      >
        <Link
          href="/pro/"
          className="tap inline-flex items-center gap-1.5 rounded-full bg-[#10204A]/10 px-4 py-1.5 text-[13.5px] font-bold transition-opacity hover:opacity-75 dark:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.3} />
          <span>{t.backToPro}</span>
        </Link>
      </SubpageHero>

      <main className="mx-auto max-w-[820px] px-4 pb-16 pt-4 sm:px-6">
        {/* Unified 3-Step Strip */}
        <section className="grid overflow-hidden rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] sm:grid-cols-3">
          {t.steps.map((step, idx) => (
            <div
              key={step.num}
              className={`p-5 ${
                idx > 0 ? "border-t border-[var(--band-border)] sm:border-l sm:border-t-0" : ""
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold ${step.badgeClass}`}
                >
                  {step.num}
                </span>
                <h2 className="text-[14.5px] font-bold text-[var(--text-primary)]">{step.title}</h2>
              </div>
              <p className="mt-2 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                {step.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Main Activation Form Card */}
        <section className="mt-6 rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--band-border)] pb-5">
            <div>
              <h2 className="font-display text-[22px] font-bold text-[var(--text-primary)]">
                {t.formTitle}
              </h2>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">{t.formSubtitle}</p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* License Key */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="wizzly-license-key"
                  className="text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  {t.keyLabel} <span className="text-rose-500">*</span>
                </label>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  WIZZ-XXXX-XXXX-XXXX
                </span>
              </div>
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
                className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-3.5 font-mono text-[16px] font-bold uppercase tracking-wider text-[var(--text-primary)] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
              />
              <p className="mt-1.5 text-[12.5px] text-[var(--text-muted)]">{t.keyHint}</p>
            </div>

            {/* Device ID */}
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="wizzly-device-id"
                  className="flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  <Monitor className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>{t.deviceLabel}</span>
                  <span className="text-rose-500">*</span>
                </label>
                {autoFilledDevice && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/14 px-2.5 py-0.5 text-[11.5px] font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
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
                className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-3 font-mono text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
              />
              <p className="mt-1.5 text-[12.5px] text-[var(--text-muted)]">{t.deviceHint}</p>
            </div>

            {/* Optional PC Name */}
            <div>
              <label
                htmlFor="wizzly-device-name"
                className="mb-2 flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--text-primary)]"
              >
                <Laptop className="h-4 w-4 text-[var(--text-muted)]" />
                <span>{t.deviceNameLabel}</span>
                <span className="font-medium text-[var(--text-muted)]">({t.optional})</span>
              </label>
              <input
                id="wizzly-device-name"
                type="text"
                maxLength={80}
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                placeholder={t.deviceNamePlaceholder}
                disabled={submitting}
                className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-[13.5px] leading-relaxed text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="tap flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10204A] text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 dark:bg-white dark:text-[#09090B]"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.submitLoading}</span>
                </>
              ) : (
                <>
                  <KeyRound className="h-4 w-4" strokeWidth={2.3} />
                  <span>{t.submitIdle}</span>
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center text-[12.5px] text-[var(--text-muted)]">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>{t.securityNote}</span>
            </p>
          </form>
        </section>

        {/* Generated Token Result Card */}
        {result && (
          <section
            ref={resultCardRef}
            className="mt-6 rounded-[28px] border border-emerald-500/35 bg-emerald-500/[0.07] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[21px] font-bold text-[var(--text-primary)]">
                    {t.resultTitle}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)]">
                    {t.resultSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold">
                <span className="rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[var(--text-primary)]">
                  {result.maskedKey}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                  {result.devicesUsed}/{result.maxDevices} {t.slotSuffix}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="wizzly-token-output"
                  className="text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  {t.tokenLabel}
                </label>
                <button
                  type="button"
                  onClick={handleCopyToken}
                  className={`tap inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-bold transition ${
                    copied
                      ? "bg-emerald-600 text-white"
                      : "bg-[#1557E6] text-white hover:bg-[#0B3FAF]"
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
                className="w-full resize-none rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 font-mono text-[13px] leading-relaxed text-[var(--text-primary)] focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)] p-4">
              <p className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--text-primary)]">
                <ClipboardCheck className="h-4 w-4 text-[#1557E6] dark:text-[#FFD24A]" />
                {t.finalStepTitle}
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {t.finalSteps.map((stepText, idx) => (
                  <li key={idx}>{stepText}</li>
                ))}
              </ol>
            </div>

            <div className="mt-4 text-right">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer text-[13px] font-bold text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
              >
                {t.activateAnother}
              </button>
            </div>
          </section>
        )}

        {/* Clean Hairline FAQ */}
        <section className="mt-10">
          <h2 className="font-display mb-3 text-[21px] font-bold text-[var(--text-primary)]">
            {t.faqHeading}
          </h2>
          <div className="divide-y divide-[var(--band-border)] overflow-hidden rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)]">
            {t.faqs.map((item, idx) => (
              <details key={idx} className="group" open={idx === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-bold text-[var(--text-primary)] marker:hidden">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-4 text-[14.5px] leading-[1.65] text-[var(--text-secondary)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 3-Column Help Strip */}
        <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
          <Link
            href="/tutorial/?guide=google-calendar-and-pro-license"
            className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div className="text-[15px] font-bold text-[var(--text-primary)]">{t.helpGuideTitle}</div>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{t.helpGuideDesc}</p>
            <span className="mt-2.5 inline-block text-[12.5px] font-bold text-[#1557E6] dark:text-[#FFD24A]">
              {t.helpGuideAction}
            </span>
          </Link>

          <a
            href={TELEGRAM_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div className="text-[15px] font-bold text-[var(--text-primary)]">{t.helpTgTitle}</div>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{t.helpTgDesc}</p>
            <span className="mt-2.5 inline-block text-[12.5px] font-bold text-[var(--text-secondary)]">
              {t.helpTgAction}
            </span>
          </a>

          <Link
            href="/bug-report/"
            className="group rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div className="text-[15px] font-bold text-[var(--text-primary)]">{t.helpBugTitle}</div>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{t.helpBugDesc}</p>
            <span className="mt-2.5 inline-block text-[12.5px] font-bold text-[var(--text-secondary)]">
              {t.helpBugAction}
            </span>
          </Link>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
