"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { MicrosoftStoreIcon } from "@/components/SiteChrome";
import { WizzlyIcon } from "@/components/WizzlyBrand";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Dock, SmartLink, WithStoreLink, type DockItem } from "@/components/home/HomeParts";
import { useDownloadTotal } from "@/lib/downloadStats";
import { LANG_CODES } from "@/lib/i18n";

export function pageDock(copy: HomeCopy): DockItem[] {
  return [
    { label: copy.nav.preview, href: "#preview", color: "#0EA5E9", icon: "notch" },
    { label: copy.nav.features, href: "#features", color: "#6366F1", icon: "widgets" },
    { label: "Wizzly Pro", href: "#pro", color: "#2563EB", icon: "pro" },
    { label: copy.nav.download, href: "#download", color: "#0F9F6E", icon: "download" },
    { label: copy.nav.releases, href: "#whats-new", color: "#1E293B", icon: "releases" },
  ];
}

/** "7.6 MB" formatted for the visitor's locale. */
export function installerSize(locale: string): string {
  const [value, unit] = WIZZLY_META.installerSize.split(" ");
  return `${Number(value).toLocaleString(locale)} ${unit}`;
}

export function HomeHero({
  copy,
  locale,
  onDownload,
}: {
  copy: HomeCopy;
  locale: string;
  onDownload: () => void;
}) {
  const { hero } = copy;
  const total = useDownloadTotal();

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/8 px-3.5 py-1.5 text-[12px] font-semibold text-[#2563EB] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>v{WIZZLY_META.version} · Windows 10 &amp; 11</span>
          <span className="h-3 w-px bg-current opacity-25" aria-hidden="true" />
          <span className="font-mono text-[11px] tabular-nums">
            {total.toLocaleString(locale)} {hero.downloads}
          </span>
        </div>

        <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]">
          {hero.title[0]}{" "}
          <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#2563EB] bg-clip-text text-transparent dark:from-[#60A5FA] dark:via-[#38BDF8] dark:to-[#818CF8]">
            {hero.title[1]}
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[var(--text-secondary)] sm:text-[18px]">
          {hero.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <SmartLink
            href={WIZZLY_META.downloadUrl}
            onClick={onDownload}
            className="wizzly-btn-primary inline-flex h-12 items-center gap-2.5 rounded-xl px-6 text-[15px] font-semibold transition active:scale-[0.98]"
          >
            <Download className="h-4.5 w-4.5" />
            <span>{hero.cta}</span>
          </SmartLink>

          <SmartLink
            href="#preview"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-[15px] font-semibold text-[var(--text-primary)] shadow-[var(--surface-shadow)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span>{copy.nav.preview}</span>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </SmartLink>
        </div>

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] text-[var(--text-muted)]">
          <span>{fill(hero.meta, { version: WIZZLY_META.version })}</span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MicrosoftStoreIcon className="h-3.5 w-3.5 shrink-0" />
            <WithStoreLink text={hero.store} href={WIZZLY_META.msStoreUrl} />
          </span>
        </p>
      </motion.div>

      {/* Clean Desktop Notch + Dock Focal Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto mt-12 max-w-4xl"
      >
        <div className="surface-card relative overflow-hidden rounded-[28px] p-2 sm:p-2.5">
          <div className="relative flex min-h-[260px] flex-col items-center justify-between overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0B1528] via-[#102A5C] to-[#0E7490] px-5 pb-6 pt-0 sm:min-h-[320px] sm:px-8">
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#38BDF8]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-56 w-72 rounded-full bg-[#2563EB]/30 blur-3xl"
            />

            {/* Top Dynamic Island Notch */}
            <div className="relative z-10 flex items-center gap-3 rounded-b-[22px] bg-[#040812] px-5 py-2.5 text-white shadow-[0_14px_34px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
              <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-inner" />
              <div className="text-left leading-tight">
                <p className="text-[12.5px] font-semibold tracking-tight">Midnight Obsidian</p>
                <p className="text-[11px] text-slate-400">Chillwave Sessions</p>
              </div>
              <div className="ml-2 flex h-4 items-end gap-[2.5px]" aria-hidden="true">
                <span className="animate-eq-1 h-full w-[2.5px] rounded-full bg-[#38BDF8]" />
                <span className="animate-eq-2 h-full w-[2.5px] rounded-full bg-[#60A5FA]" />
                <span className="animate-eq-3 h-full w-[2.5px] rounded-full bg-[#38BDF8]" />
                <span className="animate-eq-4 h-full w-[2.5px] rounded-full bg-[#818CF8]" />
              </div>
            </div>

            {/* Center Brand Emblem */}
            <div className="relative z-10 my-6 flex flex-col items-center gap-2.5">
              <WizzlyIcon
                sizeClass="h-16 w-16 sm:h-20 sm:w-20"
                className="animate-float-gentle drop-shadow-[0_16px_32px_rgba(56,189,248,0.35)]"
              />
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-medium text-sky-100 ring-1 ring-white/15 backdrop-blur-md">
                Notch · Dock · Widgets · Spotlight
              </span>
            </div>

            {/* Bottom Page Navigation Dock */}
            <div className="relative z-10">
              <Dock items={pageDock(copy)} label={hero.dock} />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function HomeNumbers({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const { numbers } = copy;
  const items = [
    [installerSize(locale), numbers.size],
    ["Rust + Win32", numbers.engine],
    [fill(numbers.languages, { count: LANG_CODES.length }), numbers.languagesNote],
    [numbers.free, numbers.freeNote],
  ];

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="surface-card grid grid-cols-2 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {items.map(([value, note]) => (
          <div key={note} className="px-5 py-6 text-center">
            <b className="block font-display text-[20px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[24px]">
              {value}
            </b>
            <span className="mt-1 block text-[13px] text-[var(--text-secondary)]">{note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
