"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  EyeOff,
  Lock,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Wifi,
} from "lucide-react";
import {
  COFFEE_TIERS,
  FAQ_ITEMS,
  PRIVACY_ITEMS,
  SYSTEM_REQUIREMENTS,
  WIZZLY_META,
  type CoffeeTier,
} from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { DesktopSandbox } from "@/components/DesktopSandbox";
import { DonateShowcase, PostDownloadModal, QrisModal } from "@/components/SupportSection";
import { VisualShowcase } from "@/components/VisualShowcase";
import { WhatsNewSection } from "@/components/WhatsNewSection";
import { WizzlyProIntroSection } from "@/components/WizzlyProIntroSection";
import { MicrosoftStoreIcon, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WizzlyIcon } from "@/components/WizzlyBrand";
import { getLanguageMeta, tr } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";
import { useWizzlyLiveData } from "@/lib/wizzlyLive";

interface DownloadStats {
  total: number;
  latest: number;
  cachedAt: number;
}

const STATS_CACHE_KEY = "wizzly_gh_download_stats_v1";
const STATS_CACHE_TTL_MS = 5 * 60 * 1000;

export function WizzlyLanding() {
  const { lang, setLang } = useSiteLang("en");
  const copy = UI_COPY[lang] ?? UI_COPY.en;
  const langMeta = getLanguageMeta(lang);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedSha, setCopiedSha] = useState(false);
  const [qrisModalOpen, setQrisModalOpen] = useState(false);
  const [postDownloadOpen, setPostDownloadOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<CoffeeTier>(
    COFFEE_TIERS.find((t) => t.recommended) ?? COFFEE_TIERS[0]
  );
  const [downloadStats, setDownloadStats] = useState<{ total: number; latest: number } | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;

    const readCached = (): DownloadStats | null => {
      try {
        const raw = localStorage.getItem(STATS_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as DownloadStats;
        if (typeof parsed.total === "number" && typeof parsed.cachedAt === "number") {
          return parsed;
        }
      } catch {
        // Ignore storage errors
      }
      return null;
    };

    const cached = readCached();
    if (cached) {
      setDownloadStats({ total: cached.total, latest: cached.latest ?? 0 });
      if (Date.now() - cached.cachedAt < STATS_CACHE_TTL_MS) {
        return;
      }
    }

    fetch("https://api.github.com/repos/loganmaxx/wizzly/releases?per_page=20", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(
        (releases: Array<{ tag_name?: string; assets?: Array<{ download_count?: number }> }>) => {
          if (cancelled || !Array.isArray(releases)) return;
          let total = 0;
          let latest = 0;
          for (const rel of releases) {
            const count = (rel.assets ?? []).reduce(
              (sum, asset) =>
                sum + (typeof asset.download_count === "number" ? asset.download_count : 0),
              0
            );
            total += count;
            if (rel.tag_name?.toLowerCase() === `v${WIZZLY_META.version}`.toLowerCase()) {
              latest = count;
            }
          }
          const nextStats = { total, latest };
          setDownloadStats(nextStats);
          try {
            localStorage.setItem(
              STATS_CACHE_KEY,
              JSON.stringify({ ...nextStats, cachedAt: Date.now() })
            );
          } catch {
            // Ignore storage quota errors
          }
        }
      )
      .catch(() => {
        // Keep cached value if available
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopySha = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(WIZZLY_META.sha256).catch(() => {});
    }
    setCopiedSha(true);
    setTimeout(() => setCopiedSha(false), 1800);
  };

  const { milestone, supporters, roadmapItems } = useWizzlyLiveData();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sapphire & Cyan Atmospheric Top Glow */}
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[660px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[540px]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        {/* Clean Editorial Hero */}
        <section className="mx-auto max-w-3xl text-center">
          {/* Wizzly App Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center sm:h-[72px] sm:w-[72px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#0EA5E9]/20 to-transparent blur-xl"
            />
            <WizzlyIcon
              sizeClass="animate-float-gentle relative h-16 w-16 sm:h-[68px] sm:w-[68px]"
              className="drop-shadow-[0_12px_24px_rgba(37,99,235,0.22)] dark:drop-shadow-[0_14px_28px_rgba(47,123,255,0.34)]"
            />
          </motion.div>

          {/* Minimalist Release Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-1 text-xs text-[var(--text-secondary)] shadow-[0_1px_4px_rgba(11,21,40,0.04)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F9F6E] dark:bg-[#34D399]" />
            <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              v{WIZZLY_META.version}
            </span>
            <span className="opacity-30">·</span>
            <span>Windows 10 &amp; 11</span>
            <span className="opacity-30">·</span>
            <span className="tabular-nums">{WIZZLY_META.installerSize}</span>
            {downloadStats !== null && (
              <>
                <span className="opacity-30">·</span>
                <span className="inline-flex items-center gap-1 font-medium tabular-nums text-[var(--text-primary)]">
                  <Download className="h-3 w-3 text-[#2563EB] dark:text-[#38BDF8]" />
                  {downloadStats.total.toLocaleString(langMeta.localeTag)}
                </span>
              </>
            )}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-6 text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]"
          >
            {copy.hero.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#2563EB] bg-clip-text text-transparent dark:from-[#60A5FA] dark:via-[#38BDF8] dark:to-[#3B82F6]">
              {copy.hero.headlineAccent}
            </span>
          </motion.h1>

          {/* Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.7] text-[var(--text-secondary)] text-pretty sm:text-[17px]"
          >
            {copy.hero.subtitle}
          </motion.p>

          {/* Focused Primary & Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={WIZZLY_META.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPostDownloadOpen(true)}
              className="wizzly-btn-primary inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-semibold transition active:scale-[0.98]"
            >
              <ArrowDownToLine className="h-4 w-4" />
              <span>{copy.hero.downloadFree.replace("{version}", WIZZLY_META.version)}</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10.5px] font-medium text-white">
                .exe
              </span>
            </a>

            <a
              href={WIZZLY_META.msStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 text-sm font-semibold text-[var(--text-primary)] shadow-[0_1px_4px_rgba(11,21,40,0.04)] transition hover:border-[var(--border-strong)]"
            >
              <MicrosoftStoreIcon className="h-4 w-4" />
              <span>Microsoft Store</span>
            </a>
          </motion.div>

          {/* Quiet Utility Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13.5px] text-[var(--text-muted)]"
          >
            <a
              href="#preview"
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {copy.hero.livePreview}
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            </a>
            <span aria-hidden="true" className="opacity-30">·</span>
            <a
              href="#pro"
              className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] transition-opacity hover:opacity-80 dark:text-[#38BDF8]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {copy.hero.coreFreePill}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <span aria-hidden="true" className="opacity-30">·</span>
            <a
              href={WIZZLY_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <Star className="h-3.5 w-3.5" />
              GitHub
            </a>
          </motion.div>
        </section>

        {/* Clean Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="surface-card mt-14 grid grid-cols-2 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl sm:mt-16 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {[
            {
              value: WIZZLY_META.installerSize,
              label: copy.metrics.installerLabel,
            },
            {
              value: "Rust + Win32",
              label: copy.metrics.engineLabel,
            },
            {
              value: copy.metrics.langValue,
              label: copy.metrics.langLabel,
            },
            {
              value: copy.metrics.freeValue,
              label: copy.metrics.freeLabel,
            },
          ].map((stat) => (
            <div key={stat.label} className="px-5 py-5 text-center sm:py-6">
              <p className="font-display text-lg font-bold tracking-[-0.02em] tabular-nums text-[var(--text-primary)] sm:text-[1.35rem]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Interactive Desktop Sandbox */}
        <motion.section
          id="preview"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-10 scroll-mt-24 sm:mt-12"
        >
          <DesktopSandbox lang={lang} />
        </motion.section>

        {/* Compact 4-Card Capabilities Bento */}
        <VisualShowcase lang={lang} />

        {/* Introducing Wizzly Pro + 7-Day Free Trial (No CC · No Auto-Charge) */}
        <WizzlyProIntroSection
          lang={lang}
          onDownloadClick={() => setPostDownloadOpen(true)}
        />

        {/* Specs, Roadmap & Privacy */}
        <section id="specs" className="mt-24 scroll-mt-24 sm:mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="section-eyebrow">Architecture</p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
              {copy.specs.title}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left: System Specs & Live Roadmap */}
            <div className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                    System Requirements
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                  Rust · Tauri 2 · Direct2D
                </span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {SYSTEM_REQUIREMENTS.map((spec) => (
                  <div
                    key={spec.label.en}
                    className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="text-xs font-medium text-[var(--text-muted)] sm:col-span-4">
                      {tr(spec.label, lang)}
                    </span>
                    <div className="sm:col-span-8">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {spec.value}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        {tr(spec.detail, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Roadmap Pills */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                {roadmapItems.map((item, idx) => (
                  <span
                    key={item.id ?? `${item.title.en}-${idx}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                      item.done
                        ? "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                        : "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
                    }`}
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F9F6E] dark:text-[#34D399]" />
                    ) : (
                      <CircleDashed className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                    )}
                    {tr(item.title, lang)}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Local-First Privacy */}
            <div className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F9F6E]/10 text-[#0F9F6E] dark:bg-[#34D399]/12 dark:text-[#34D399]">
                    <Lock className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                    {copy.specs.privacyTitle}
                  </h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {copy.specs.privacySub}
                </p>

                <div className="mt-6 space-y-2.5">
                  {PRIVACY_ITEMS.map((item, idx) => {
                    const Icon =
                      idx === 0 ? EyeOff : idx === 1 ? Database : idx === 2 ? ShieldCheck : Wifi;
                    return (
                      <div
                        key={item.id}
                        className="tonal-tile flex items-start gap-3.5 rounded-2xl p-4"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                        <div>
                          <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                            {tr(item.title, lang)}
                          </p>
                          <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                            {tr(item.description, lang)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focused Download + Integrated FAQ Section */}
        <section id="download" className="mt-24 scroll-mt-24 sm:mt-28">
          <div className="surface-card overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Left: Primary Download Box */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F9F6E]/10 px-3 py-1 text-xs font-semibold text-[#0F9F6E] dark:bg-[#34D399]/12 dark:text-[#34D399]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {copy.download.recommendedBadge}
                  </span>
                  {downloadStats !== null && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[var(--text-muted)]">
                      <Download className="h-3.5 w-3.5" />
                      {downloadStats.total.toLocaleString(langMeta.localeTag)}{" "}
                      {copy.download.downloadsUnit}
                    </span>
                  )}
                </div>

                <h2 className="font-display mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                  Download Wizzly v{WIZZLY_META.version}
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                  {copy.download.subtitle.replace("{size}", WIZZLY_META.installerSize)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={WIZZLY_META.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setPostDownloadOpen(true)}
                    className="wizzly-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold transition active:scale-[0.98]"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    <span className="font-mono text-[13px]">{WIZZLY_META.installerFile}</span>
                  </a>
                  <a
                    href={WIZZLY_META.msStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <MicrosoftStoreIcon className="h-4 w-4" />
                    {copy.download.msStoreAlt}
                  </a>
                </div>

                <div className="mt-4">
                  <a
                    href={WIZZLY_META.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <span>GitHub Releases</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </div>

                {/* SHA-256 Verification Box */}
                <div className="tonal-tile mt-8 rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-muted)]">
                      SHA-256 Checksum
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      aria-label="Copy SHA-256 checksum"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      {copiedSha ? (
                        <>
                          <Check className="h-3 w-3 text-[#0F9F6E] dark:text-[#34D399]" />
                          {copy.download.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          {copy.download.copy}
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 break-all font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {WIZZLY_META.sha256}
                  </p>
                </div>
              </div>

              {/* Right: Integrated FAQ Accordion */}
              <div
                id="faq"
                className="scroll-mt-24 lg:col-span-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {copy.download.quickFaq}
                  </p>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <Link
                      href="/tutorial"
                      className="inline-flex items-center gap-1 text-[#2563EB] hover:underline dark:text-[#38BDF8]"
                    >
                      {copy.nav.tutorials}
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                    <Link
                      href="/bug-report"
                      className="inline-flex items-center gap-1 text-[#DC405B] hover:underline dark:text-[#FB7185]"
                    >
                      {copy.nav.bugReport}
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                <div className="divide-y divide-[var(--border-hairline)]">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q.en}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                        >
                          <span className="text-[14px] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8]">
                            {tr(item.q, lang)}
                          </span>
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                              isOpen
                                ? "border-[#2563EB] bg-[#2563EB] text-white"
                                : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] group-hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <Plus
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isOpen ? "rotate-45" : ""
                              }`}
                            />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 pr-8 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
                                {tr(item.a, lang)}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focused Changelog */}
        <WhatsNewSection lang={lang} />

        {/* Flagship Support & Live Supporter Wall */}
        <DonateShowcase
          lang={lang}
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
          onOpenQris={() => setQrisModalOpen(true)}
          milestone={milestone}
          supporters={supporters}
        />
      </main>

      <SiteFooter lang={lang} />

      <PostDownloadModal
        open={postDownloadOpen}
        onClose={() => setPostDownloadOpen(false)}
        lang={lang}
        selectedTier={selectedTier}
        onSelectTier={setSelectedTier}
      />

      <QrisModal
        open={qrisModalOpen}
        onClose={() => setQrisModalOpen(false)}
        lang={lang}
        selectedTier={selectedTier}
      />
    </div>
  );
}
