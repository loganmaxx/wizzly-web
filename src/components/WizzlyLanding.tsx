"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Coffee,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  EyeOff,
  Globe,
  Info,
  Lock,
  Moon,
  Plus,
  ShieldCheck,
  Star,
  Sun,
  Wifi,
} from "lucide-react";
import {
  COFFEE_TIERS,
  FAQ_ITEMS,
  PRIVACY_ITEMS,
  SYSTEM_REQUIREMENTS,
  WIZZLY_META,
  type CoffeeTier,
  type Lang,
} from "@/data/wizzlyData";
import { DesktopSandbox } from "@/components/DesktopSandbox";
import { DonateShowcase, PostDownloadModal, QrisModal } from "@/components/SupportSection";
import { VisualShowcase } from "@/components/VisualShowcase";
import { WhatsNewSection } from "@/components/WhatsNewSection";
import { formatUsdAmount } from "@/lib/supabase";
import { useWizzlyLiveData } from "@/lib/wizzlyLive";

interface DownloadStats {
  total: number;
  latest: number;
  cachedAt: number;
}

const STATS_CACHE_KEY = "wizzly_gh_download_stats_v1";
const STATS_CACHE_TTL_MS = 5 * 60 * 1000;
const THEME_STORAGE_KEY = "wizzly_theme";

function MicrosoftStoreIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 21" fill="none" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="9" height="9" rx="1.2" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" rx="1.2" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" rx="1.2" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" rx="1.2" fill="#FFB900" />
    </svg>
  );
}

export function WizzlyLanding() {
  const [lang, setLang] = useState<Lang>("en");
  const [isDark, setIsDark] = useState(false);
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
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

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
  const { raisedUsd, targetUsd } = milestone;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Soft Cloud-Indigo Atmospheric Top Glow */}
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

      {/* Minimalist Sticky Navigation */}
      <header className="studio-nav sticky top-0 z-50 border-b border-[var(--border-hairline)]">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/images/wizzly-icon.png"
              alt="Wizzly"
              width={30}
              height={30}
              className="h-7.5 w-7.5 object-contain drop-shadow-[0_2px_6px_rgba(24,23,58,0.16)]"
            />
            <span className="text-[15px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Wizzly
            </span>
            <span className="hidden rounded-full border border-[#1e96fc]/25 bg-[#1e96fc]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1272c8] dark:border-[#38bdf8]/25 dark:bg-[#38bdf8]/12 dark:text-[#7dd3fc] sm:inline-block">
              v{WIZZLY_META.version}
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-[var(--text-secondary)] md:flex">
            <a href="#preview" className="transition hover:text-[var(--text-primary)]">
              {lang === "id" ? "Pratinjau" : "Preview"}
            </a>
            <a href="#features" className="transition hover:text-[var(--text-primary)]">
              {lang === "id" ? "Fitur" : "Features"}
            </a>
            <a href="#whats-new" className="transition hover:text-[var(--text-primary)]">
              {lang === "id" ? "Rilis" : "Changelog"}
            </a>
            <a href="#download" className="transition hover:text-[var(--text-primary)]">
              {lang === "id" ? "Unduh" : "Download"}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Warm Marigold Support Pill */}
            <a
              href="#donate"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-400/15 px-3 py-1.5 text-[11px] font-semibold text-amber-800 transition hover:border-amber-500/55 hover:bg-amber-400/25 dark:border-amber-400/35 dark:bg-amber-400/12 dark:text-amber-300 dark:hover:border-amber-400/60 dark:hover:bg-amber-400/20"
            >
              <Coffee className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span className="hidden sm:inline">{lang === "id" ? "Dukung" : "Support"}</span>
            </a>

            {/* Theme Switcher (Airy Cloud Light <-> Midnight Indigo Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Cloud Light theme" : "Switch to Midnight Indigo Dark theme"}
              title={isDark ? "Cloud Light" : "Midnight Indigo Dark"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-[#3e4278]" />}
            </button>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "id" ? "en" : "id"))}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              aria-label="Switch language"
            >
              <Globe className="h-3 w-3 opacity-75" />
              {lang.toUpperCase()}
            </button>

            {/* Primary Download CTA */}
            <a
              href="#download"
              className="wizzly-btn-primary inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-xs font-semibold transition active:scale-[0.98]"
            >
              {lang === "id" ? "Unduh" : "Download"}
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* Compact Editorial Hero */}
        <section className="mx-auto max-w-4xl text-center">
          {/* Floating Wizzly Mascot Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mb-5 flex h-18 w-18 items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#1e96fc]/25 via-[#9b5cff]/20 to-[#fbbf24]/25 blur-xl dark:from-[#38bdf8]/30 dark:via-[#c084fc]/25 dark:to-[#fbbf24]/20"
            />
            <img
              src="/images/wizzly-icon.png"
              alt="Wizzly Mascot"
              width={68}
              height={68}
              className="animate-float-gentle relative h-17 w-17 object-contain drop-shadow-[0_10px_24px_rgba(24,23,58,0.18)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
            />
          </motion.div>

          {/* Live Release Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs text-[var(--text-secondary)] shadow-[0_2px_10px_-4px_rgba(22,21,51,0.08)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.65)]" />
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
                  <Download className="h-3 w-3 text-[#1e96fc] dark:text-[#38bdf8]" />
                  {downloadStats.total.toLocaleString(lang === "id" ? "id-ID" : "en-US")}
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
            {lang === "id" ? (
              <>
                Desktop Windows,{" "}
                <span className="bg-gradient-to-r from-[#1e96fc] via-[#6d5dfc] to-[#9b5cff] bg-clip-text text-transparent dark:from-[#60c5ff] dark:via-[#9e8cff] dark:to-[#d19cff]">
                  lebih rapi &amp; hidup.
                </span>
              </>
            ) : (
              <>
                Windows desktop,{" "}
                <span className="bg-gradient-to-r from-[#1e96fc] via-[#6d5dfc] to-[#9b5cff] bg-clip-text text-transparent dark:from-[#60c5ff] dark:via-[#9e8cff] dark:to-[#d19cff]">
                  crafted to feel effortless.
                </span>
              </>
            )}
          </motion.h1>

          {/* Concise Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {lang === "id"
              ? "Dynamic Island Notch, Liquid Dock + Genie Effect GPU VSync, 4 Native Direct2D Widgets, dan Alt+Space Spotlight — ringan, lokal, dan 100% gratis dengan Rust."
              : "Dynamic Island Notch, Liquid Dock with GPU VSync Genie Effect, 4 Native Direct2D Widgets, and Alt+Space Spotlight — engineered in Rust, local-first, and 100% free."}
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
              {lang === "id"
                ? `Download v${WIZZLY_META.version} Gratis`
                : `Download v${WIZZLY_META.version} Free`}
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#161533]/12 dark:text-[#161533]">
                .exe
              </span>
            </a>

            <a
              href={WIZZLY_META.msStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] shadow-[0_2px_10px_-4px_rgba(22,21,51,0.08)] transition hover:border-[var(--border-strong)]"
            >
              <MicrosoftStoreIcon className="h-3.5 w-3.5" />
              <span>Microsoft Store</span>
            </a>

            <a
              href="#preview"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {lang === "id" ? "Live Preview" : "Live Preview"}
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
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              {lang === "id" ? (
                <>
                  <strong className="font-semibold text-[var(--text-secondary)]">
                    Disarankan .exe langsung:
                  </strong>{" "}
                  versi Microsoft Store mungkin kurang stabil &amp; update lebih lambat karena
                  menunggu review Microsoft.
                </>
              ) : (
                <>
                  <strong className="font-semibold text-[var(--text-secondary)]">
                    Direct .exe recommended:
                  </strong>{" "}
                  the Microsoft Store build may be less stable &amp; receive updates slower while
                  awaiting Microsoft review.
                </>
              )}
            </span>
          </motion.p>

          {/* Compact Marigold Support Callout Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-6 flex justify-center"
          >
            <a
              href="#donate"
              className="group inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-500/30 bg-amber-400/12 px-4 py-1.5 text-xs transition hover:border-amber-500/55 hover:bg-amber-400/20 dark:border-amber-400/30 dark:bg-amber-400/[0.08] dark:hover:border-amber-400/55 dark:hover:bg-amber-400/[0.14]"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-300">
                <Coffee className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                {lang === "id" ? "100% Gratis & Independen" : "100% Free & Community Funded"}
              </span>
              <span className="hidden text-amber-600/40 dark:text-amber-400/40 sm:inline">•</span>
              <span className="text-[var(--text-secondary)]">
                {lang === "id"
                  ? `Dukung Wizzly tetap gratis & aktif ($${formatUsdAmount(raisedUsd)}/$${formatUsdAmount(targetUsd)})`
                  : `Help keep Wizzly free & updated ($${formatUsdAmount(raisedUsd)}/$${formatUsdAmount(targetUsd)})`}
              </span>
              <span className="inline-flex items-center gap-0.5 font-semibold text-amber-800 dark:text-amber-300">
                {lang === "id" ? "Dukung" : "Support"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
              label: lang === "id" ? "Installer Web" : "Web Installer",
              dot: "bg-[#1e96fc]",
            },
            {
              value: "Rust + Win32",
              label: lang === "id" ? "Arsitektur Native" : "Native Engine",
              dot: "bg-[#9b5cff]",
            },
            {
              value: lang === "id" ? "6 Bahasa" : "6 Languages",
              label: lang === "id" ? "Bawaan + Komunitas" : "Built-in + Locales",
              dot: "bg-[#22c55e]",
            },
            {
              value: lang === "id" ? "100% Gratis" : "100% Free",
              label: lang === "id" ? "Lokal & Tanpa Iklan" : "Local-First & No Ads",
              dot: "bg-[#f59e0b]",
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
          className="mt-8 scroll-mt-20"
        >
          <DesktopSandbox lang={lang} />
        </motion.section>

        {/* Compact 4-Card Capabilities Bento */}
        <VisualShowcase lang={lang} />

        {/* Unified Compact Specs, Roadmap & Privacy Strip */}
        <section id="specs" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: System Specs & Live Roadmap */}
            <div className="surface-card rounded-3xl p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1e96fc]/12 text-[#1e96fc] dark:bg-[#38bdf8]/15 dark:text-[#38bdf8]">
                    <Cpu className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {lang === "id" ? "Spesifikasi & Roadmap" : "Specs & Roadmap"}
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
                      {spec.label[lang]}
                    </span>
                    <div className="sm:col-span-8">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {spec.value}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        {spec.detail[lang]}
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
                        : "border-[#9b5cff]/35 bg-[#9b5cff]/10 text-[#6d28d9] dark:border-[#c084fc]/35 dark:bg-[#c084fc]/12 dark:text-[#e9d5ff]"
                    }`}
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-[#22c55e]" />
                    ) : (
                      <CircleDashed className="h-3 w-3 shrink-0 text-[#9b5cff] dark:text-[#c084fc]" />
                    )}
                    {item.title[lang]}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Local-First Privacy */}
            <div className="surface-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#22c55e]/12 text-[#16a34a] dark:bg-[#4ade80]/15 dark:text-[#4ade80]">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {lang === "id" ? "100% Privasi Lokal" : "Local-First Privacy"}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {lang === "id"
                    ? "Tanpa akun, tanpa telemetri, tanpa server pelacak. Semua data tetap di PC kamu."
                    : "No accounts, no telemetry, no cloud sync. Everything stays right on your PC."}
                </p>

                <div className="mt-4 space-y-3">
                  {PRIVACY_ITEMS.map((item, idx) => {
                    const Icon =
                      idx === 0 ? EyeOff : idx === 1 ? Database : idx === 2 ? ShieldCheck : Wifi;
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-3 dark:bg-white/[0.025]"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#1e96fc] dark:text-[#38bdf8]" />
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {item.title[lang]}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                            {item.description[lang]}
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
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#15803d] dark:text-[#4ade80]">
                    <ShieldCheck className="h-3 w-3" />
                    {lang === "id"
                      ? "Disarankan • Installer Web (.exe)"
                      : "Recommended • Direct Web (.exe)"}
                  </span>
                  {downloadStats !== null && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                      <Download className="h-3 w-3" />
                      {downloadStats.total.toLocaleString(lang === "id" ? "id-ID" : "en-US")}{" "}
                      {lang === "id" ? "unduhan" : "downloads"}
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                  Download Wizzly v{WIZZLY_META.version}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === "id"
                    ? `Installer ringan ${WIZZLY_META.installerSize} untuk Windows 10 & 11 (64-bit). Paling stabil dengan Dock auto-start andal saat boot.`
                    : `Lightweight ${WIZZLY_META.installerSize} installer for Windows 10 & 11 (64-bit). Best stability and reliable Dock auto-start on boot.`}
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
                    {lang === "id" ? "MS Store (Alt)" : "MS Store (Alt)"}
                  </a>
                </div>

                {/* Concise Store Stability Note */}
                <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-500/25 bg-amber-400/10 px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)] dark:bg-amber-400/[0.06]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <p>
                    <span className="font-semibold text-amber-900 dark:text-amber-200">
                      {lang === "id" ? "Catatan Store: " : "Store Note: "}
                    </span>
                    {lang === "id"
                      ? "Versi Microsoft Store mungkin kurang stabil (Dock sering tidak langsung muncul saat boot) dan pembaruannya lebih lambat karena harus menunggu proses review Microsoft. Gunakan installer web (.exe) di atas."
                      : "The Microsoft Store build may be less stable (Dock may not appear on first boot) and receives updates slower while waiting for Microsoft Store review. Use the direct web (.exe) installer above."}
                  </p>
                </div>

                {/* SHA-256 Verification Box */}
                <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/80 p-3.5 dark:bg-black/35">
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
                          <Check className="h-3 w-3 text-[#22c55e]" />
                          {lang === "id" ? "Disalin" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          {lang === "id" ? "Salin" : "Copy"}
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
                className="scroll-mt-24 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-4 dark:bg-white/[0.02] sm:p-5 lg:col-span-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {lang === "id" ? "Pertanyaan Umum (FAQ)" : "Quick FAQ"}
                  </p>
                  <a
                    href={`${WIZZLY_META.githubUrl}/issues`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#1e96fc] hover:underline dark:text-[#38bdf8]"
                  >
                    {lang === "id" ? "Tanya di GitHub" : "Ask on GitHub"}
                    <ChevronRight className="h-3 w-3" />
                  </a>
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
                          <span className="text-xs font-semibold text-[var(--text-primary)] transition group-hover:text-[#1e96fc] dark:group-hover:text-[#7dd3fc] sm:text-[13px]">
                            {item.q[lang]}
                          </span>
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                              isOpen
                                ? "border-[#18173a] bg-[#18173a] text-white dark:border-white dark:bg-white dark:text-[#141330]"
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
                                {item.a[lang]}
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

      {/* Clean Minimalist Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 py-7">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/wizzly-icon.png"
                alt="Wizzly"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>
                © {new Date().getFullYear()} Wizzly • Built by Adrian for Windows 10 &amp; 11.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#donate"
                className="inline-flex items-center gap-1 font-semibold text-amber-700 transition hover:text-amber-600 dark:text-amber-300 dark:hover:text-amber-200"
              >
                <Coffee className="h-3.5 w-3.5" />
                {lang === "id" ? "Dukung" : "Support"}
              </a>
              <a
                href={WIZZLY_META.donation.contact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[var(--text-primary)]"
              >
                Telegram ({WIZZLY_META.donation.contact.telegramHandle})
              </a>
              <a
                href={`mailto:${WIZZLY_META.donation.contact.email}`}
                className="transition hover:text-[var(--text-primary)]"
              >
                {WIZZLY_META.donation.contact.email}
              </a>
              <a
                href={WIZZLY_META.msStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <MicrosoftStoreIcon className="h-3 w-3" />
                Microsoft Store
              </a>
              <a
                href={WIZZLY_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[var(--text-primary)]"
              >
                GitHub
              </a>
              <a
                href={WIZZLY_META.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[var(--text-primary)] transition hover:text-[#1e96fc] dark:hover:text-[#38bdf8]"
              >
                v{WIZZLY_META.version}
              </a>
            </div>
          </div>
        </div>
      </footer>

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
