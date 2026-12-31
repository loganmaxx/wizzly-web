"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { WizzlyLogo } from "@/components/WizzlyBrand";
import { getLanguageMeta, SUPPORTED_LANGUAGES, tr, type Lang, type LocalizedString } from "@/lib/i18n";
import { useSiteTheme } from "@/lib/sitePreferences";

const CHROME_LABELS: {
  pricing: LocalizedString;
  guide: LocalizedString;
  contact: LocalizedString;
  lyricsBy: LocalizedString;
  proNoticeAria: LocalizedString;
  proNoticePrefix: LocalizedString;
  proNoticeLink: LocalizedString;
} = {
  pricing: {
    en: "Pricing",
    id: "Harga",
    ms: "Harga",
    tr: "Fiyatlar",
    "zh-cn": "价格",
    "zh-hant": "價格",
    es: "Precios",
    "pt-br": "Preços",
    uk: "Ціни",
    pl: "Cennik",
    vi: "Bảng giá",
  },
  guide: {
    en: "Guide",
    id: "Panduan",
    ms: "Panduan",
    tr: "Rehber",
    "zh-cn": "指南",
    "zh-hant": "指南",
    es: "Guía",
    "pt-br": "Guia",
    uk: "Гайд",
    pl: "Poradnik",
    vi: "Hướng dẫn",
  },
  contact: {
    en: "Contact",
    id: "Kontak",
    ms: "Hubungi",
    tr: "İletişim",
    "zh-cn": "联系",
    "zh-hant": "聯絡",
    es: "Contacto",
    "pt-br": "Contato",
    uk: "Контакти",
    pl: "Kontakt",
    vi: "Liên hệ",
  },
  lyricsBy: {
    en: "Lyrics by",
    id: "Lirik dari",
    ms: "Lirik oleh",
    tr: "Şarkı sözleri:",
    "zh-cn": "歌词来源",
    "zh-hant": "歌詞來源",
    es: "Letras por",
    "pt-br": "Letras por",
    uk: "Тексти від",
    pl: "Teksty od",
    vi: "Lời bài hát từ",
  },
  proNoticeAria: {
    en: "Wizzly Pro activation notice",
    id: "Pengumuman aktivasi Wizzly Pro",
    ms: "Notis pengaktifan Wizzly Pro",
    tr: "Wizzly Pro etkinleştirme bildirimi",
    "zh-cn": "Wizzly Pro 激活提示",
    "zh-hant": "Wizzly Pro 啟用提示",
    es: "Aviso de activación de Wizzly Pro",
    "pt-br": "Aviso de ativação do Wizzly Pro",
    uk: "Повідомлення про активацію Wizzly Pro",
    pl: "Informacja o aktywacji Wizzly Pro",
    vi: "Thông báo kích hoạt Wizzly Pro",
  },
  proNoticePrefix: {
    en: "Pro key not working? ",
    id: "Key Pro tidak bisa dipakai? ",
    ms: "Kunci Pro tidak berfungsi? ",
    tr: "Pro anahtarı çalışmıyor mu? ",
    "zh-cn": "Pro 密钥无法使用？",
    "zh-hant": "Pro 金鑰無法使用？",
    es: "¿Tu clave Pro no funciona? ",
    "pt-br": "Chave Pro não funciona? ",
    uk: "Ключ Pro не працює? ",
    pl: "Klucz Pro nie działa? ",
    vi: "Key Pro không hoạt động? ",
  },
  proNoticeLink: {
    en: "Open the activation guide",
    id: "Buka panduan aktivasi",
    ms: "Buka panduan pengaktifan",
    tr: "Etkinleştirme kılavuzunu aç",
    "zh-cn": "打开激活指南",
    "zh-hant": "開啟啟用指南",
    es: "Abrir guía de activación",
    "pt-br": "Abrir guia de ativação",
    uk: "Відкрити інструкцію активації",
    pl: "Otwórz poradnik aktywacji",
    vi: "Mở hướng dẫn kích hoạt",
  },
};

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

  const isHome = pathname === "/" || pathname === "/id" || pathname === "/id/";
  const isPro = pathname?.startsWith("/pro");
  const isProActivate = pathname?.startsWith("/pro/activate");
  const isTutorial = pathname?.startsWith("/tutorial") || pathname?.startsWith("/wiki");
  const isBugReport = pathname?.startsWith("/bug-report");
  const isContact = pathname?.startsWith("/contact");
  const isLegal = pathname?.startsWith("/privacy") || pathname?.startsWith("/terms");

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
    { href: anchorHref("#features"), label: copy.features, active: false },
    { href: anchorHref("#pricing"), label: tr(CHROME_LABELS.pricing, lang), active: Boolean(isPro) },
    { href: "/tutorial", label: tr(CHROME_LABELS.guide, lang), active: Boolean(isTutorial) },
    { href: "/bug-report", label: copy.bugReport, active: Boolean(isBugReport) },
  ];

  const hasFullBleedHero = isHome || isTutorial || isBugReport || isPro || isContact || isLegal;

  return (
    <>
      {!hasFullBleedHero && !isProActivate && (
        <div
          role="region"
          aria-label={tr(CHROME_LABELS.proNoticeAria, lang)}
          className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-2 text-center text-[14px] leading-5 text-[var(--text-secondary)]"
        >
          {tr(CHROME_LABELS.proNoticePrefix, lang)}
          <Link href="/pro/activate/" className="text-link">
            {tr(CHROME_LABELS.proNoticeLink, lang)}
          </Link>
        </div>
      )}
      <header
        className={`studio-nav pointer-events-none inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5 ${
          hasFullBleedHero ? "fixed" : "sticky"
        }`}
      >
        <div className="studio-nav-pill pointer-events-auto mx-auto flex h-[56px] max-w-[1040px] items-center justify-between gap-3 rounded-full pl-4 pr-2 sm:pl-5 sm:pr-2.5">
          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/" className="flex items-center transition-opacity hover:opacity-85">
              <WizzlyLogo heightClass="h-6 sm:h-7" />
            </Link>
          </div>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[14.5px] font-semibold leading-6 transition-colors ${
                    item.active
                      ? "bg-[#10204a]/8 text-[#10204a] dark:bg-white/12 dark:text-white"
                      : "text-[#10204a]/85 hover:bg-[#10204a]/6 hover:text-[#10204a] dark:text-[#a1a1aa] dark:hover:bg-white/8 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              title={isDark ? "Light Mode" : "Dark Mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#10204a]/7 text-[#10204a] transition-colors hover:bg-[#10204a]/12 dark:bg-white/8 dark:text-[#fafafa] dark:hover:bg-white/14"
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.8} />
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
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#10204a]/7 px-3 text-[#10204a] transition-colors hover:bg-[#10204a]/12 dark:bg-white/8 dark:text-[#fafafa] dark:hover:bg-white/14"
              >
                <Globe className="h-3.5 w-3.5 opacity-75" />
                <span className="text-[12.5px] font-bold">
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
                  className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_16px_38px_rgba(16,32,74,0.16)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.65)]"
                >
                  <div className="menu-scroll max-h-80 overflow-y-auto p-1.5">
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
 ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
 : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
 }`}
                      >
                        <span className="truncate">{item.nativeName}</span>
                        <span className="flex items-center gap-1.5">
                          <span className="font-mono text-[13px] opacity-60">
                            {item.shortLabel}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </span>
                      </button>
                    );
                  })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href={anchorHref("#download")}
              className="tap inline-flex h-9 items-center rounded-full bg-[#10204a] px-4 text-[13.5px] font-bold text-white transition-colors hover:bg-[#19306b] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]"
            >
              <span>{copy.download}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#10204a]/7 text-[#10204a] transition-colors hover:bg-[#10204a]/12 dark:bg-white/8 dark:text-[#fafafa] dark:hover:bg-white/14 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-[1040px] rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-3 shadow-lg backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
 item.active
 ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
 : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
 }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
              <Link
                href={anchorHref("#donate")}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {copy.supportLong}
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const footer = UI_COPY[lang]?.footer ?? UI_COPY.en.footer;

  const columns = [
    {
      title: footer.productCol,
      links: [
        ["/#features", nav.features],
        ["/pro/", "Wizzly Pro"],
        ["/#whats-new", nav.changelog],
        ["/#download", nav.download],
      ],
    },
    {
      title: footer.resourcesCol,
      links: [
        ["/tutorial/", tr(CHROME_LABELS.guide, lang)],
        ["/bug-report/", nav.bugReport],
        ["/contact/", tr(CHROME_LABELS.contact, lang)],
      ],
    },
    {
      title: footer.legalCol,
      links: [
        ["/privacy/", nav.privacy],
        ["/terms/", nav.terms],
        [WIZZLY_META.githubUrl, "GitHub"],
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#1557E6] to-[#0E42B8] text-white dark:bg-none dark:bg-[#111115]">
      {/* Inverted top corners: canvas sheet curves down into the blue footer (opposite of SubpageHero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-8 w-full rounded-b-[32px] bg-[var(--bg-canvas)] sm:h-10 sm:rounded-b-[44px] dark:border-b dark:border-white/10"
      />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-10">
        <div className="grid gap-10 py-14 md:py-16 lg:grid-cols-[1.2fr_1.8fr] lg:gap-16">
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-85">
              <WizzlyLogo heightClass="h-7" forceDark />
            </Link>
            <p className="mt-4 max-w-[20rem] text-[15px] leading-6 text-white/80 dark:text-[#A1A1AA]">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-display text-[15.5px] font-bold leading-6 text-white">
                  {column.title}
                </p>
                <ul className="mt-3 grid gap-2 text-[14.5px] leading-6 text-white/75 dark:text-[#A1A1AA]">
                  {column.links.map(([href, label]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="transition-colors hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-[14px] leading-5 text-white/70 sm:flex-row sm:justify-between dark:border-white/10 dark:text-[#71717A]">
          <p>
            © {new Date().getFullYear()} Wizzly. {footer.builtBy}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <span>
              {tr(CHROME_LABELS.lyricsBy, lang)}{" "}
              <a
                href="https://lrclib.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                LRCLIB
              </a>
            </span>
            <a
              href={WIZZLY_META.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums transition-colors hover:text-white"
            >
              v{WIZZLY_META.version}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
