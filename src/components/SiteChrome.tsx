"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Coffee,
  Download,
  Globe,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { ProSurveyToast } from "@/components/ProSurveyToast";
import { WizzlyLogo } from "@/components/WizzlyBrand";
import { getLanguageMeta, SUPPORTED_LANGUAGES, type Lang } from "@/lib/i18n";
import { useSiteTheme } from "@/lib/sitePreferences";

export function MicrosoftStoreIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 21" fill="none" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="9" height="9" rx="1.2" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" rx="1.2" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" rx="1.2" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" rx="1.2" fill="#FFB900" />
    </svg>
  );
}

interface SiteHeaderProps {
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
}

export function SiteHeader({ lang, onSelectLang }: SiteHeaderProps) {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useSiteTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const copy = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const activeLangMeta = getLanguageMeta(lang);

  const isHome = pathname === "/";
  const isPro = pathname?.startsWith("/pro");
  const isProActivate = pathname?.startsWith("/pro/activate");
  const isTutorial = pathname?.startsWith("/tutorial") || pathname?.startsWith("/wiki");
  const isBugReport = pathname?.startsWith("/bug-report");
  const showSurveyToast = isHome || Boolean(isTutorial);
  const isId = lang === "id";

  const anchorHref = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [langMenuOpen]);

  const navItems = [
    { href: anchorHref("#preview"), label: copy.preview, active: false },
    { href: anchorHref("#features"), label: copy.features, active: false },
    { href: anchorHref("#whats-new"), label: copy.changelog, active: false },
    { href: "/pro", label: "Pro", active: Boolean(isPro), icon: Sparkles },
    { href: "/tutorial", label: copy.tutorials, active: Boolean(isTutorial) },
    { href: "/bug-report", label: copy.bugReport, active: Boolean(isBugReport) },
  ];

  return (
    <>
      {!isProActivate && (
        <div
          role="region"
          aria-label={isId ? "Pengumuman aktivasi Wizzly Pro" : "Wizzly Pro activation notice"}
          className="relative z-50 border-b border-amber-500/30 bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-[#2563EB]/12 text-[var(--text-primary)] dark:border-amber-400/25 dark:from-amber-500/18 dark:via-amber-400/10 dark:to-[#38BDF8]/15"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 text-center text-[12px] leading-snug sm:px-8 sm:text-[12.5px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              {isId ? "Kendala redeem key Pro?" : "Can't redeem your Pro key?"}
            </span>
            <span className="text-[var(--text-secondary)]">
              {isId
                ? "Update ke v1.0.1 lalu ikuti panduan aktivasi via browser."
                : "Update to v1.0.1 and follow the browser activation guide."}
            </span>
            <Link
              href="/pro/activate/"
              className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-[#0B1528] shadow-sm transition hover:bg-amber-400"
            >
              <span>{isId ? "Buka Panduan" : "Activate Now"}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      )}
      <header className="studio-nav sticky top-0 z-50 border-b border-[var(--border-hairline)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/" className="flex items-center transition-opacity hover:opacity-85">
              <WizzlyLogo heightClass="h-7" />
            </Link>
            <span className="hidden rounded-md bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-muted)] sm:inline-block">
              v{WIZZLY_META.version}
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
                    item.active
                      ? "bg-[#2563EB]/10 font-semibold text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/80 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={anchorHref("#donate")}
              className="hidden h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[#9B620E] dark:hover:text-[#FBBF24] lg:inline-flex"
            >
              <Coffee className="h-3.5 w-3.5 text-[#C78318] dark:text-[#FBBF24]" />
              <span>{copy.support}</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              title={isDark ? "Light Mode" : "Dark Mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--text-secondary)]" />
              )}
            </button>

            {/* 11-Language Dropdown Selector */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={copy.languageMenuLabel}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Globe className="h-3.5 w-3.5 opacity-75" />
                <span className="font-mono text-[11px] font-semibold">
                  {activeLangMeta.shortLabel}
                </span>
                <ChevronDown
                  className={`h-3 w-3 opacity-60 transition-transform ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={copy.languageMenuLabel}
                  className="absolute right-0 mt-2 max-h-80 w-56 overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-[0_20px_50px_-14px_rgba(11,21,40,0.18)] backdrop-blur-xl dark:bg-[#0E172E] dark:shadow-[0_24px_60px_-14px_rgba(2,6,18,0.85)]"
                >
                  {SUPPORTED_LANGUAGES.map((item) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onSelectLang(item.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                          active
                            ? "bg-[#2563EB]/10 font-semibold text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <span className="truncate">{item.nativeName}</span>
                        <span className="flex items-center gap-1.5">
                          <span className="font-mono text-[10.5px] opacity-60">
                            {item.shortLabel}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href={anchorHref("#download")}
              className="wizzly-btn-primary inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-[13px] font-semibold transition active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5 sm:hidden" />
              <span>{copy.download}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-5 py-4 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      item.active
                        ? "bg-[#2563EB]/10 font-semibold text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {Icon && <Icon className="h-4 w-4" />}
                      {item.label}
                    </span>
                  </Link>
                );
              })}
              <Link
                href={anchorHref("#donate")}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-xl bg-[#C78318]/10 px-3.5 py-2.5 text-sm font-semibold text-[#9B620E] dark:bg-[#FBBF24]/10 dark:text-[#FBBF24]"
              >
                <Coffee className="h-4 w-4" />
                {copy.supportLong}
              </Link>
            </nav>
          </div>
        )}
      </header>
      {showSurveyToast && <ProSurveyToast lang={lang} />}
    </>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const footer = UI_COPY[lang]?.footer ?? UI_COPY.en.footer;

  return (
    <footer className="mt-24 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 pb-10 pt-14 sm:mt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <WizzlyLogo heightClass="h-7" />
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
              {footer.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
              <a
                href={WIZZLY_META.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] transition hover:underline dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
              >
                v{WIZZLY_META.version}
              </a>
              <span>Windows 10 &amp; 11 (64-bit)</span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                {footer.productCol}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--text-secondary)]">
                <li>
                  <Link href="/#preview" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.preview}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.features}
                  </Link>
                </li>
                <li>
                  <Link href="/#whats-new" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.changelog}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pro"
                    className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] transition-opacity hover:opacity-80 dark:text-[#38BDF8]"
                  >
                    Wizzly Pro
                  </Link>
                </li>
                <li>
                  <Link href="/#download" className="transition-colors hover:text-[var(--text-primary)]">
                    {footer.downloadExe}
                  </Link>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.msStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    <MicrosoftStoreIcon className="h-3.5 w-3.5" />
                    Microsoft Store
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                {footer.resourcesCol}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--text-secondary)]">
                <li>
                  <Link
                    href="/tutorial"
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {nav.tutorials}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bug-report"
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {nav.bugReport}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/survey"
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {nav.proSurvey}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#donate"
                    className="font-medium text-[#B47412] transition-opacity hover:opacity-80 dark:text-[#FBBF24]"
                  >
                    {nav.supportLong}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                {footer.legalCol}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--text-secondary)]">
                <li>
                  <Link href="/about" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition-colors hover:text-[var(--text-primary)]">
                    {nav.terms}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-[var(--text-primary)]">
                    {lang === "id" ? "Hubungi Kami" : "Contact Us"}
                  </Link>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Wizzly · {footer.builtBy}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <span>
              Lyrics by{" "}
              <a
                href="https://lrclib.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
              >
                LRCLIB
              </a>
            </span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <Link href="/about" className="transition-colors hover:text-[var(--text-primary)]">
              {nav.about}
            </Link>
            <span aria-hidden="true" className="opacity-40">·</span>
            <Link href="/privacy" className="transition-colors hover:text-[var(--text-primary)]">
              {nav.privacy}
            </Link>
            <span aria-hidden="true" className="opacity-40">·</span>
            <Link href="/terms" className="transition-colors hover:text-[var(--text-primary)]">
              {nav.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
