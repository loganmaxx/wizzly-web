"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Bug,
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
  const isTutorial = pathname?.startsWith("/tutorial") || pathname?.startsWith("/wiki");
  const isBugReport = pathname?.startsWith("/bug-report");
  const showSurveyToast = isHome || Boolean(isTutorial);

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
    { href: "/tutorial", label: copy.tutorials, active: Boolean(isTutorial), icon: BookOpen },
    { href: "/bug-report", label: copy.bugReport, active: Boolean(isBugReport), icon: Bug },
  ];

  return (
    <>
      <header className="studio-nav sticky top-0 z-50 border-b border-[var(--border-hairline)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center transition-opacity hover:opacity-90">
              <WizzlyLogo heightClass="h-7 sm:h-7.5" />
            </Link>
            <span className="hidden rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF] sm:inline-block">
              v{WIZZLY_META.version}
            </span>
          </div>

          <nav className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition lg:px-3 lg:text-[13px] ${
                    item.active
                      ? "bg-[#2878FF]/12 font-semibold text-[#2878FF] dark:bg-[#31C8FF]/14 dark:text-[#31C8FF]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/70 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href={anchorHref("#donate")}
              className="hidden items-center gap-1.5 rounded-full border border-[#C78318]/30 bg-[#C78318]/10 px-3 py-1.5 text-[11px] font-semibold text-[#9B620E] transition hover:border-[#C78318]/50 hover:bg-[#C78318]/18 dark:border-[#FFBD59]/30 dark:bg-[#FFBD59]/10 dark:text-[#FFBD59] dark:hover:border-[#FFBD59]/55 dark:hover:bg-[#FFBD59]/18 sm:inline-flex"
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>{copy.support}</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              title={isDark ? "Light Mode" : "Dark Mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-[#FFBD59]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#101D36]" />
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
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Globe className="h-3 w-3 opacity-80" />
                <span>{activeLangMeta.shortLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 opacity-70 transition-transform ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={copy.languageMenuLabel}
                  className="absolute right-0 mt-2 max-h-80 w-56 overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-[0_20px_50px_-14px_rgba(16,29,54,0.28)] backdrop-blur-xl dark:border-[#263957] dark:bg-[#111D38] dark:shadow-[0_24px_60px_-14px_rgba(2,6,18,0.85)]"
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
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          active
                            ? "bg-[#2878FF]/12 font-semibold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <span className="truncate">{item.nativeName}</span>
                        <span className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] opacity-65">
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
              className="wizzly-btn-primary inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5 sm:hidden" />
              <span>{copy.download}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-4 py-3 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                      item.active
                        ? "bg-[#2878FF]/12 font-semibold text-[#2878FF] dark:bg-[#31C8FF]/14 dark:text-[#31C8FF]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {Icon && <Icon className="h-3.5 w-3.5" />}
                      {item.label}
                    </span>
                  </Link>
                );
              })}
              <Link
                href={anchorHref("#donate")}
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-xl border border-[#C78318]/25 bg-[#C78318]/10 px-3 py-2 text-xs font-semibold text-[#9B620E] dark:border-[#FFBD59]/25 dark:bg-[#FFBD59]/10 dark:text-[#FFBD59]"
              >
                <Coffee className="h-3.5 w-3.5" />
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
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 pb-8 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <WizzlyLogo heightClass="h-7" />
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              {footer.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={WIZZLY_META.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2878FF] transition hover:underline dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]"
              >
                v{WIZZLY_META.version}
              </a>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                Windows 10 &amp; 11 (64-bit)
              </span>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {footer.productCol}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <Link href="/#preview" className="transition hover:text-[var(--text-primary)]">
                    {nav.preview}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="transition hover:text-[var(--text-primary)]">
                    {nav.features}
                  </Link>
                </li>
                <li>
                  <Link href="/#whats-new" className="transition hover:text-[var(--text-primary)]">
                    {nav.changelog}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pro"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2878FF] transition hover:opacity-80 dark:text-[#31C8FF]"
                  >
                    <Sparkles className="h-3 w-3" />
                    Wizzly Pro (7-Day Trial)
                  </Link>
                </li>
                <li>
                  <Link href="/#download" className="transition hover:text-[var(--text-primary)]">
                    {footer.downloadExe}
                  </Link>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.msStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
                  >
                    <MicrosoftStoreIcon className="h-3 w-3" />
                    Microsoft Store
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {footer.resourcesCol}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <Link
                    href="/tutorial"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
                  >
                    <BookOpen className="h-3 w-3" />
                    {nav.tutorials}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bug-report"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
                  >
                    <Bug className="h-3 w-3" />
                    {nav.bugReport}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/survey"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
                  >
                    <BarChart3 className="h-3 w-3" />
                    {nav.proSurvey}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#donate"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#C78318] transition hover:opacity-80 dark:text-[#FFBD59]"
                  >
                    <Coffee className="h-3 w-3" />
                    {nav.supportLong}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {footer.legalCol}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <Link href="/about" className="transition hover:text-[var(--text-primary)]">
                    {nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="transition hover:text-[var(--text-primary)]">
                    {nav.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition hover:text-[var(--text-primary)]">
                    {nav.terms}
                  </Link>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--text-primary)]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.donation.contact.threadsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--text-primary)]"
                  >
                    Threads ({WIZZLY_META.donation.contact.threadsHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={WIZZLY_META.donation.contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--text-primary)]"
                  >
                    Telegram ({WIZZLY_META.donation.contact.telegramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${WIZZLY_META.donation.contact.email}`}
                    className="transition hover:text-[var(--text-primary)]"
                  >
                    {WIZZLY_META.donation.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Wizzly • {footer.builtBy}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span>
              Lyrics by{" "}
              <a
                href="https://lrclib.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
              >
                LRCLIB
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <Link href="/about" className="transition hover:text-[var(--text-primary)]">
              {nav.about}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/privacy" className="transition hover:text-[var(--text-primary)]">
              {nav.privacy}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="transition hover:text-[var(--text-primary)]">
              {nav.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
