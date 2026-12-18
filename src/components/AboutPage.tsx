"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  Music,
  Send,
  Sparkles,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WizzlyIcon } from "@/components/WizzlyBrand";
import { useSiteLang } from "@/lib/sitePreferences";

export function AboutPage() {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const copy = UI_COPY[lang]?.about ?? UI_COPY.en.about;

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

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-start gap-5 sm:flex-row sm:items-center"
        >
          <WizzlyIcon
            sizeClass="h-16 w-16 shrink-0"
            className="drop-shadow-[0_12px_24px_rgba(40,120,255,0.28)]"
          />
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
              <Sparkles className="h-3 w-3" />
              {copy.badge}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
              {copy.heading}
            </h1>
          </div>
        </motion.div>

        <div className="mt-8 space-y-5">
          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {copy.storyTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.storyP1}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.storyP2}
            </p>
          </section>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="surface-card rounded-2xl p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                <Cpu className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                {copy.p1Title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.p1Body}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]">
                <Lock className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                {copy.p2Title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.p2Body}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C78318]/12 text-[#C78318] dark:bg-[#FFBD59]/15 dark:text-[#FFBD59]">
                <Layers className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                {copy.p3Title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.p3Body}
              </p>
            </div>
          </div>

          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {copy.creditsTitle}
            </h2>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="flex items-center gap-2.5">
                  <Music className="h-4 w-4 text-[#2878FF] dark:text-[#31C8FF]" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">Lyrics by LRCLIB</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">{copy.lrclibSub}</p>
                  </div>
                </div>
                <a
                  href="https://lrclib.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#2878FF] hover:underline dark:text-[#31C8FF]"
                >
                  lrclib.net <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Rust + Tauri 2 + Win32 / Direct2D / Direct3D11
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">{copy.stackSub}</p>
                </div>
                <a
                  href={WIZZLY_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#download"
                className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition"
              >
                {copy.downloadCta.replace("{version}", WIZZLY_META.version)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#donate"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <Coffee className="h-3.5 w-3.5 text-[#C78318] dark:text-[#FFBD59]" />
                {copy.supportCta}
              </Link>
              <Link
                href="/privacy"
                className="text-xs font-medium text-[var(--text-secondary)] hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
              >
                {copy.privacyCta}
              </Link>
              <Link
                href="/terms"
                className="text-xs font-medium text-[var(--text-secondary)] hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
              >
                {nav.terms}
              </Link>
            </div>
          </section>

          <section id="contact" className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {lang === "id" ? "Hubungi Kami (Contact Us)" : "Contact Us"}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {lang === "id"
                ? "Sudah membayar Wizzly Pro tapi belum menerima License Key, atau butuh bantuan lainnya? Hubungi kami lewat salah satu kanal berikut sambil menyertakan email checkout & bukti pembayaran:"
                : "Already paid for Wizzly Pro but haven't received your License Key, or need help with anything else? Reach out via any channel below with your checkout email & receipt:"}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <a
                href={`mailto:${WIZZLY_META.donation.contact.email}?subject=Wizzly%20Pro%20Support`}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Email
                  </div>
                  <div className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {WIZZLY_META.donation.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={WIZZLY_META.donation.contact.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Threads
                  </div>
                  <div className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {WIZZLY_META.donation.contact.threadsHandle}
                  </div>
                </div>
              </a>

              <a
                href={WIZZLY_META.donation.contact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[#2878FF] dark:hover:border-[#31C8FF]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <Send className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Telegram
                  </div>
                  <div className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {WIZZLY_META.donation.contact.telegramHandle}
                  </div>
                </div>
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
