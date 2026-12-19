"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Bug,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { tr, type LocalizedString } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";
import { getSupabaseClient, type BugSeverity } from "@/lib/supabase";

const BUG_CATEGORIES: Array<{ id: string; label: LocalizedString }> = [
  { id: "Notch", label: { en: "Dynamic Island Notch", id: "Dynamic Island Notch" } },
  { id: "Dock", label: { en: "Liquid Dock & Genie", id: "Liquid Dock & Genie" } },
  { id: "Widgets", label: { en: "Desktop Widgets", id: "Widget Desktop" } },
  { id: "Spotlight", label: { en: "Alt+Space Spotlight", id: "Alt+Space Spotlight" } },
  {
    id: "Installer / Auto-Start",
    label: { en: "Installer / Auto-Start", id: "Installer / Auto-Start" },
  },
  { id: "Performance / RAM", label: { en: "Performance / RAM", id: "Performa / RAM" } },
  {
    id: "Multi-Monitor / HiDPI",
    label: { en: "Multi-Monitor / HiDPI", id: "Multi-Monitor / HiDPI" },
  },
  { id: "Other", label: { en: "Other", id: "Lainnya" } },
];

const SEVERITY_OPTIONS: Array<{
  id: BugSeverity;
  label: LocalizedString;
  dotClass: string;
  activeClass: string;
}> = [
  {
    id: "low",
    label: { en: "Low (Minor UI)", id: "Rendah (UI Kecil)" },
    dotClass: "bg-[#159B68] dark:bg-[#38D996]",
    activeClass:
      "border-[#159B68]/50 bg-[#159B68]/12 text-[#159B68] dark:border-[#38D996]/50 dark:bg-[#38D996]/15 dark:text-[#38D996]",
  },
  {
    id: "medium",
    label: { en: "Medium (Annoying)", id: "Sedang (Mengganggu)" },
    dotClass: "bg-[#2878FF] dark:bg-[#31C8FF]",
    activeClass:
      "border-[#2878FF]/50 bg-[#2878FF]/12 text-[#2878FF] dark:border-[#31C8FF]/50 dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]",
  },
  {
    id: "high",
    label: { en: "High (Broken feature)", id: "Tinggi (Fitur Rusak)" },
    dotClass: "bg-[#C78318] dark:bg-[#FFBD59]",
    activeClass:
      "border-[#C78318]/50 bg-[#C78318]/12 text-[#9B620E] dark:border-[#FFBD59]/50 dark:bg-[#FFBD59]/15 dark:text-[#FFBD59]",
  },
  {
    id: "critical",
    label: { en: "Critical (Crash / Freeze)", id: "Kritis (Crash / Hang)" },
    dotClass: "bg-[#DC405B] dark:bg-[#FF647C]",
    activeClass:
      "border-[#DC405B]/50 bg-[#DC405B]/12 text-[#DC405B] dark:border-[#FF647C]/50 dark:bg-[#FF647C]/15 dark:text-[#FF647C]",
  },
];

const APP_VERSION_OPTIONS = [
  `v${WIZZLY_META.version} (Direct .exe)`,
  `v${WIZZLY_META.version} (Microsoft Store)`,
  "v0.1.8",
  "v0.1.7",
  "v0.1.6",
  "v0.1.5",
  "v0.1.4",
  "v0.1.3",
  "Older / Other",
];

const WINDOWS_VERSION_OPTIONS = [
  "Windows 11 (24H2 / 23H2 / 22H2)",
  "Windows 10 (64-bit)",
  "Other",
];

const LAST_SUBMIT_STORAGE_KEY = "wizzly_last_bug_submit_at";
const SUBMIT_COOLDOWN_MS = 15_000;

export function BugReportPage() {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const copy = UI_COPY[lang]?.bugReport ?? UI_COPY.en.bugReport;

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>("Notch");
  const [severity, setSeverity] = useState<BugSeverity>("medium");
  const [appVersion, setAppVersion] = useState<string>(APP_VERSION_OPTIONS[0]);
  const [windowsVersion, setWindowsVersion] = useState<string>(WINDOWS_VERSION_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [reporterContact, setReporterContact] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    title: string;
    category: string;
    severity: BugSeverity;
    appVersion: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanTitle = title.trim();
    const cleanDesc = description.trim();

    if (cleanTitle.length < 4) {
      setErrorMsg(
        lang === "id"
          ? "Judul bug minimal 4 karakter agar mudah diidentifikasi."
          : "Please enter a bug title of at least 4 characters."
      );
      return;
    }

    if (cleanDesc.length < 10) {
      setErrorMsg(
        lang === "id"
          ? "Jelaskan detail bug atau langkah reproduksinya minimal 10 karakter."
          : "Please describe the bug or steps to reproduce (at least 10 characters)."
      );
      return;
    }

    try {
      const lastSubmit = Number(localStorage.getItem(LAST_SUBMIT_STORAGE_KEY) || "0");
      if (Date.now() - lastSubmit < SUBMIT_COOLDOWN_MS) {
        setErrorMsg(
          lang === "id"
            ? "Tunggu beberapa detik sebelum mengirim laporan bug berikutnya."
            : "Please wait a few seconds before submitting another bug report."
        );
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setSubmitting(true);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("wizzly_bug_reports").insert({
        title: cleanTitle,
        description: cleanDesc,
        category,
        severity,
        app_version: appVersion,
        windows_version: windowsVersion,
        reporter_name: reporterName.trim() || null,
        reporter_contact: reporterContact.trim() || null,
        status: "open",
      });

      if (error) throw error;

      try {
        localStorage.setItem(LAST_SUBMIT_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }

      setSubmittedSummary({
        title: cleanTitle,
        category,
        severity,
        appVersion,
      });
      setTitle("");
      setDescription("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      const missingTable =
        msg.toLowerCase().includes("does not exist") ||
        msg.toLowerCase().includes("could not find the table") ||
        msg.toLowerCase().includes("wizzly_bug_reports");
      setErrorMsg(
        missingTable
          ? lang === "id"
            ? "Tabel laporan bug sedang disiapkan oleh admin. Sementara ini kamu bisa kirim laporan langsung lewat Telegram atau GitHub Issues di sebelah kanan."
            : "The bug report database table is currently being initialized by the admin. In the meantime, feel free to report via Telegram or GitHub Issues on the right."
          : msg ||
              (lang === "id"
                ? "Gagal mengirim laporan bug. Coba lagi sebentar."
                : "Failed to submit bug report. Please try again.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[460px]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>
        </div>

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC405B]/30 bg-[#DC405B]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#DC405B] dark:border-[#FF647C]/30 dark:bg-[#FF647C]/12 dark:text-[#FF647C]">
            <Bug className="h-3 w-3" />
            {copy.badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            {submittedSummary ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="surface-card rounded-3xl p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#159B68]/30 bg-[#159B68]/12 text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/15 dark:text-[#38D996]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {copy.successTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.successBody}
                </p>

                <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-4 dark:bg-[#1B2B49]/40">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {copy.summaryLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {submittedSummary.title}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-medium text-[var(--text-secondary)]">
                      {submittedSummary.category}
                    </span>
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[var(--text-secondary)]">
                      {submittedSummary.appVersion}
                    </span>
                    <span className="rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-2.5 py-0.5 font-mono font-semibold uppercase text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
                      {submittedSummary.severity}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition"
                  >
                    <Bug className="h-3.5 w-3.5" />
                    {copy.submitAnother}
                  </button>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    {nav.backHome}
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="surface-card space-y-5 rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <label
                    htmlFor="bug-title"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {copy.titleLabel}{" "}
                    <span className="text-[#DC405B] dark:text-[#FF647C]">*</span>
                  </label>
                  <input
                    id="bug-title"
                    type="text"
                    required
                    maxLength={140}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={copy.titlePlaceholder}
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bug-category"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {copy.areaLabel}
                    </label>
                    <select
                      id="bug-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                    >
                      {BUG_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {tr(cat.label, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bug-app-version"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {copy.appVerLabel}
                    </label>
                    <select
                      id="bug-app-version"
                      value={appVersion}
                      onChange={(e) => setAppVersion(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                    >
                      {APP_VERSION_OPTIONS.map((ver) => (
                        <option key={ver} value={ver}>
                          {ver}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bug-win-version"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {copy.winVerLabel}
                    </label>
                    <select
                      id="bug-win-version"
                      value={windowsVersion}
                      onChange={(e) => setWindowsVersion(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                    >
                      {WINDOWS_VERSION_OPTIONS.map((os) => (
                        <option key={os} value={os}>
                          {os}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]">
                      {copy.severityLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SEVERITY_OPTIONS.map((opt) => {
                        const active = severity === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSeverity(opt.id)}
                            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                              active
                                ? opt.activeClass
                                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span className={`h-2 w-2 shrink-0 rounded-full ${opt.dotClass}`} />
                            <span className="truncate">{tr(opt.label, lang)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bug-description"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {copy.detailsLabel}{" "}
                    <span className="text-[#DC405B] dark:text-[#FF647C]">*</span>
                  </label>
                  <textarea
                    id="bug-description"
                    required
                    rows={5}
                    maxLength={2500}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={copy.detailsPlaceholder}
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bug-name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="bug-name"
                      type="text"
                      maxLength={80}
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bug-contact"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {copy.contactLabel}
                    </label>
                    <input
                      id="bug-contact"
                      type="text"
                      maxLength={120}
                      value={reporterContact}
                      onChange={(e) => setReporterContact(e.target.value)}
                      placeholder="Email / Telegram @username / Discord"
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#DC405B]/35 bg-[#DC405B]/10 px-4 py-3 text-xs text-[#DC405B] dark:border-[#FF647C]/35 dark:bg-[#FF647C]/12 dark:text-[#FF647C]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#159B68] dark:text-[#38D996]" />
                    {copy.privateHint}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold transition disabled:opacity-60 sm:text-sm"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {copy.submitting}
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        {copy.submitBtn}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="surface-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <Info className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-sm font-bold text-[var(--text-primary)]">{copy.tipsTitle}</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {[copy.tip1, copy.tip2, copy.tip3].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2878FF] dark:bg-[#31C8FF]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-5 sm:p-6">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{copy.helpTitle}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.helpBody}
              </p>

              <div className="mt-4 space-y-2">
                <Link
                  href="/tutorial"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF]/40 dark:bg-[#1B2B49]/40"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                    {copy.browseTutorials}
                  </span>
                </Link>
                <a
                  href={`${WIZZLY_META.githubUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] dark:bg-[#1B2B49]/40"
                >
                  <span>GitHub Issues</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
                <a
                  href={WIZZLY_META.donation.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] dark:bg-[#1B2B49]/40"
                >
                  <span>Telegram ({WIZZLY_META.donation.contact.telegramHandle})</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
