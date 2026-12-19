"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  BookOpen,
  Bug,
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
  Info,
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

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-12">
        {/* Compact Editorial Hero */}
        <section className="mx-auto max-w-4xl text-center">
          {/* Floating Wizzly Mascot Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2878FF]/35 via-[#31C8FF]/25 to-[#4590FF]/25 blur-xl"
            />
            <WizzlyIcon
              sizeClass="animate-float-gentle relative h-[72px] w-[72px]"
              className="drop-shadow-[0_14px_28px_rgba(40,120,255,0.28)] dark:drop-shadow-[0_16px_32px_rgba(40,120,255,0.38)]"
            />
          </motion.div>

          {/* Live Release Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs text-[var(--text-secondary)] shadow-[0_2px_12px_-4px_rgba(16,29,54,0.08)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#159B68] shadow-[0_0_8px_rgba(21,155,104,0.65)] dark:bg-[#38D996] dark:shadow-[0_0_8px_rgba(56,217,150,0.65)]" />
            <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              v{WIZZLY_META.version}
            </span>
            <span className="opacity-35">•</span>
            <span>Windows 10 &amp; 11</span>
            <span className="opacity-35">•</span>
            <span className="font-mono text-[11px]">{WIZZLY_META.installerSize}</span>
            {downloadStats !== null && (
              <>
                <span className="opacity-35">•</span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  <Download className="h-3 w-3 text-[#2878FF] dark:text-[#31C8FF]" />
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
            className="mt-5 text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]"
          >
            {copy.hero.headlinePrefix}{" "}
            <span className="bg-gradient-to-r from-[#2878FF] via-[#159EDB] to-[#2878FF] bg-clip-text text-transparent dark:from-[#4590FF] dark:via-[#31C8FF] dark:to-[#2878FF]">
              {copy.hero.headlineAccent}
            </span>
          </motion.h1>

          {/* Concise Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {copy.hero.subtitle}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <a
              href={WIZZLY_META.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPostDownloadOpen(true)}
              className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition active:scale-[0.98]"
            >
              <ArrowDownToLine className="h-4 w-4" />
              {copy.hero.downloadFree.replace("{version}", WIZZLY_META.version)}
              <span className="rounded-full bg-white/18 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                .exe
              </span>
            </a>

            <a
              href={WIZZLY_META.msStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] shadow-[0_2px_10px_-4px_rgba(16,29,54,0.08)] transition hover:border-[var(--border-strong)]"
            >
              <MicrosoftStoreIcon className="h-3.5 w-3.5" />
              <span>Microsoft Store</span>
            </a>

            <a
              href="#preview"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {copy.hero.livePreview}
              <ChevronRight className="h-4 w-4 opacity-70" />
            </a>

            <a
              href={WIZZLY_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Star className="h-3.5 w-3.5" />
              GitHub
            </a>
          </motion.div>

          {/* Subtle Microsoft Store Caveat Micro-Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="mx-auto mt-3 inline-flex max-w-xl items-start justify-center gap-1.5 text-[11.5px] leading-relaxed text-[var(--text-muted)]"
          >
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C78318] dark:text-[#FFBD59]" />
            <span>
              <strong className="font-semibold text-[var(--text-secondary)]">
                {copy.hero.storeNoteLabel}
              </strong>{" "}
              {copy.hero.storeNoteBody}
            </span>
          </motion.p>

          {/* Wizzly Pro v1.0.0 Free Trial Announcement Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-4 flex justify-center"
          >
            <a
              href="#pro"
              className="group inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#2878FF]/28 bg-[#2878FF]/8 px-3.5 py-1.5 text-[11.5px] transition hover:border-[#2878FF]/50 hover:bg-[#2878FF]/14 dark:border-[#31C8FF]/28 dark:bg-[#31C8FF]/[0.08] dark:hover:border-[#31C8FF]/50 dark:hover:bg-[#31C8FF]/[0.14]"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#2878FF] dark:text-[#31C8FF]">
                <Sparkles className="h-3 w-3" />
                {copy.hero.coreFreePill}
              </span>
              <span className="hidden opacity-35 sm:inline">•</span>
              <span className="text-[var(--text-secondary)]">{copy.hero.proPlannedPill}</span>
              <span className="inline-flex items-center gap-0.5 font-semibold text-[#159B68] dark:text-[#38D996]">
                {copy.hero.supportCta}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </motion.div>
        </section>

        {/* Compact Architectural Metric Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="surface-card mt-10 grid grid-cols-2 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {[
            {
              value: WIZZLY_META.installerSize,
              label: copy.metrics.installerLabel,
              dot: "bg-[#2878FF]",
            },
            {
              value: "Rust + Win32",
              label: copy.metrics.engineLabel,
              dot: "bg-[#159EDB] dark:bg-[#31C8FF]",
            },
            {
              value: copy.metrics.langValue,
              label: copy.metrics.langLabel,
              dot: "bg-[#159B68] dark:bg-[#38D996]",
            },
            {
              value: copy.metrics.freeValue,
              label: copy.metrics.freeLabel,
              dot: "bg-[#C78318] dark:bg-[#FFBD59]",
            },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-4 text-center">
              <p className="inline-flex items-center gap-2 font-mono text-lg font-bold tracking-tight tabular-nums text-[var(--text-primary)] sm:text-xl">
                <span className={`h-1.5 w-1.5 rounded-full ${stat.dot}`} />
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[var(--text-muted)]">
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
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 scroll-mt-24"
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

        {/* Unified Compact Specs, Roadmap & Privacy Strip */}
        <section id="specs" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: System Specs & Live Roadmap */}
            <div className="surface-card rounded-3xl p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                    <Cpu className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {copy.specs.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Rust • Tauri 2 • Direct2D
                </span>
              </div>

              <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                {SYSTEM_REQUIREMENTS.map((spec) => (
                  <div
                    key={spec.label.en}
                    className="grid gap-1 py-2.5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)] sm:col-span-4">
                      {tr(spec.label, lang)}
                    </span>
                    <div className="sm:col-span-8">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {spec.value}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        {tr(spec.detail, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Compact Roadmap Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                {roadmapItems.map((item, idx) => (
                  <span
                    key={item.id ?? `${item.title.en}-${idx}`}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      item.done
                        ? "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                        : "border-[#2878FF]/30 bg-[#2878FF]/10 text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]"
                    }`}
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-[#159B68] dark:text-[#38D996]" />
                    ) : (
                      <CircleDashed className="h-3 w-3 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                    )}
                    {tr(item.title, lang)}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Local-First Privacy */}
            <div className="surface-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {copy.specs.privacyTitle}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {copy.specs.privacySub}
                </p>

                <div className="mt-4 space-y-3">
                  {PRIVACY_ITEMS.map((item, idx) => {
                    const Icon =
                      idx === 0 ? EyeOff : idx === 1 ? Database : idx === 2 ? ShieldCheck : Wifi;
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 p-3 dark:bg-[#1B2B49]/40"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {tr(item.title, lang)}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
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

        {/* Focused Download + Compact FAQ Section */}
        <section id="download" className="mt-20 scroll-mt-24 sm:mt-24">
          <div className="surface-card overflow-hidden rounded-[28px] p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Primary Download Box */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                    <ShieldCheck className="h-3 w-3" />
                    {copy.download.recommendedBadge}
                  </span>
                  {downloadStats !== null && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                      <Download className="h-3 w-3" />
                      {downloadStats.total.toLocaleString(langMeta.localeTag)}{" "}
                      {copy.download.downloadsUnit}
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                  Download Wizzly v{WIZZLY_META.version}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.download.subtitle.replace("{size}", WIZZLY_META.installerSize)}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={WIZZLY_META.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setPostDownloadOpen(true)}
                    className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition active:scale-[0.98] sm:text-sm"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    {WIZZLY_META.installerFile}
                  </a>
                  <a
                    href={WIZZLY_META.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    GitHub Releases
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                  <a
                    href={WIZZLY_META.msStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-transparent px-3.5 py-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <MicrosoftStoreIcon />
                    {copy.download.msStoreAlt}
                  </a>
                </div>

                {/* Concise Store Stability Note */}
                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#C78318]/25 bg-[#C78318]/10 px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)] dark:border-[#FFBD59]/25 dark:bg-[#FFBD59]/[0.06]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C78318] dark:text-[#FFBD59]" />
                  <p>
                    <span className="font-semibold text-[#9B620E] dark:text-[#FFBD59]">
                      {copy.download.storeNoteTitle}
                    </span>
                    {copy.download.storeNoteBody}
                  </p>
                </div>

                {/* SHA-256 Verification Box */}
                <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/80 p-3.5 dark:bg-[#080F24]/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      SHA-256 Checksum
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      aria-label="Copy SHA-256 checksum"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      {copiedSha ? (
                        <>
                          <Check className="h-3 w-3 text-[#159B68] dark:text-[#38D996]" />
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
                  <p className="mt-1.5 break-all font-mono text-[10.5px] leading-relaxed text-[var(--text-secondary)]">
                    {WIZZLY_META.sha256}
                  </p>
                </div>
              </div>

              {/* Right: Integrated Compact FAQ Accordion */}
              <div
                id="faq"
                className="scroll-mt-24 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-4 dark:bg-[#1B2B49]/35 sm:p-5 lg:col-span-6"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {copy.download.quickFaq}
                  </p>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/tutorial"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2878FF] hover:underline dark:text-[#31C8FF]"
                    >
                      {copy.nav.tutorials}
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                    <Link
                      href="/bug-report"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#DC405B] hover:underline dark:text-[#FF647C]"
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
                          className="group flex w-full items-center justify-between gap-3 py-3 text-left"
                        >
                          <span className="text-xs font-semibold text-[var(--text-primary)] transition group-hover:text-[#2878FF] dark:group-hover:text-[#31C8FF] sm:text-[13px]">
                            {tr(item.q, lang)}
                          </span>
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                              isOpen
                                ? "border-[#2878FF] bg-[#2878FF] text-white"
                                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                            }`}
                          >
                            <Plus
                              className={`h-3 w-3 transition-transform duration-200 ${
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
                              <p className="pb-3.5 pr-4 text-xs leading-relaxed text-[var(--text-secondary)]">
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
