"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CreditCard,
  FolderKanban,
  Layers,
  LayoutGrid,
  Monitor,
  Palette,
  PanelTop,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { WIZZLY_META, type Lang } from "@/data/wizzlyData";

interface WizzlyProIntroSectionProps {
  lang: Lang;
  onDownloadClick?: () => void;
}

export function WizzlyProIntroSection({
  lang,
  onDownloadClick,
}: WizzlyProIntroSectionProps) {
  const isId = lang === "id";

  const guarantees = [
    {
      icon: CalendarClock,
      title: isId ? "Gratis 7 Hari Penuh" : "7-Day Full Pro Trial",
      desc: isId
        ? "Coba seluruh fitur Pro langsung di aplikasi Wizzly v1.0.1 dengan 1 klik."
        : "Unlock every Pro feature for 7 full days in 1 click inside Wizzly v1.0.1.",
    },
    {
      icon: CreditCard,
      title: isId ? "Tanpa Kartu Kredit" : "No Credit Card Required",
      desc: isId
        ? "Tanpa input kartu, tanpa akun, dan tanpa registrasi untuk mulai trial."
        : "No card details, no payment method, and no account sign-up needed to start.",
    },
    {
      icon: ShieldCheck,
      title: isId ? "Tidak Ada Tagihan Saat Habis" : "No Charge When It Ends",
      desc: isId
        ? "Nol perpanjangan otomatis. Setelah 7 hari, otomatis kembali ke Wizzly Free Core."
        : "Zero auto-billing or hidden fees. After 7 days, it cleanly returns to Free Core.",
    },
  ];

  const proHighlights = [
    {
      icon: Monitor,
      tint: "bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]",
      title: isId ? "Multi-Monitor Dock & Notch" : "Multi-Monitor Dock & Notch",
      desc: isId
        ? "Tampilkan Dock & Dynamic Island bersamaan di 2+ monitor dengan ukuran ikon & Auto-Hide independen."
        : "Run Dock & Dynamic Island simultaneously on 2+ displays with independent sizing & Auto-Hide.",
    },
    {
      icon: PanelTop,
      tint: "bg-[#0EA5E9]/12 text-[#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]",
      title: isId ? "Top Menu Bar ala macOS" : "macOS-Style Top Menu Bar",
      desc: isId
        ? "Gaya Tahoe adaptif, Seamless, & Frosted lengkap dengan menu File–Help & popover status."
        : "Adaptive Tahoe, Seamless, and Frosted bar with native File–Help menus & status popovers.",
    },
    {
      icon: LayoutGrid,
      tint: "bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]",
      title: isId ? "Window Tiling Manager" : "Window Tiling Manager",
      desc: isId
        ? "Tata jendela 50/50, 1/3, 2/3, Grid 2×2 & pindah antar monitor beda DPI via visual picker."
        : "Snap windows into halves, thirds, quarters, or move across mixed-DPI displays effortlessly.",
    },
    {
      icon: Layers,
      tint: "bg-[#8B5CF6]/12 text-[#7C3AED] dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]",
      title: isId ? "Workspaces 1-Klik" : "1-Click Workspaces",
      desc: isId
        ? "Mode Coding, Design, Gaming, & Meeting yang otomatis ganti Dock, tema, DND, & layout jendela."
        : "Coding, Design, Gaming, & Meeting modes that switch Dock apps, theme, DND, & window layout.",
    },
    {
      icon: FolderKanban,
      tint: "bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300",
      title: isId ? "App Folders di Dock" : "App Folders on Dock",
      desc: isId
        ? "Drag & drop ikon Dock ke folder kaca 2×2 agar Dock tetap rapi tanpa penuh sesak."
        : "Drag & drop pinned icons into clean 2×2 glass folders right inside your Dock.",
    },
    {
      icon: ArrowLeftRight,
      tint: "bg-[#159B68]/12 text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]",
      title: isId ? "Quick Convert & Pro Themes" : "Quick Convert & Pro Themes",
      desc: isId
        ? "Konversi gambar/PDF/ZIP/FFmpeg offline di Notch plus Pro Theme Studio & Wallpaper Auto-Match."
        : "Offline image/PDF/ZIP/FFmpeg converter in Notch plus Pro Theme Studio & Wallpaper Auto-Match.",
    },
  ];

  return (
    <section id="pro" className="mt-24 scroll-mt-24 sm:mt-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card relative overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12"
      >
        {/* Subtle sapphire/emerald ambient top accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent dark:via-[#38BDF8]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#2563EB]/8 blur-3xl dark:bg-[#38BDF8]/10"
        />

        <div className="relative z-10">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {isId ? "Baru di v1.0.0 · Wizzly Pro" : "New in v1.0.0 · Wizzly Pro"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F9F6E]/10 px-3 py-1 text-xs font-semibold text-[#0F9F6E] dark:bg-[#34D399]/12 dark:text-[#34D399]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {isId ? "Gratis 7 Hari · Tanpa CC" : "7-Day Free Trial · No Card"}
                </span>
              </div>

              <h2 className="font-display mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                {isId ? "Kenalan dengan Wizzly Pro. " : "Meet Wizzly Pro. "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#0F9F6E] bg-clip-text text-transparent dark:from-[#60A5FA] dark:via-[#38BDF8] dark:to-[#34D399]">
                  {isId ? "Coba gratis 7 hari dulu." : "Try it free for 7 days."}
                </span>
              </h2>

              <p className="mt-3.5 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                {isId
                  ? "Fitur inti Wizzly Core tetap 100% gratis selamanya. Ingin naik kelas ke Multi-Monitor Dock & Notch, Top Menu Bar ala macOS, Window Tiling, Workspaces, & Quick Convert? Aktifkan trial gratis 7 hari langsung di dalam aplikasi — tanpa kartu kredit, dan tidak ada biaya apa pun ketika masa trial habis."
                  : "All Wizzly Core features stay 100% free forever. Want simultaneous Multi-Monitor Dock & Notch, a macOS-style Top Menu Bar, Window Tiling, Workspaces, and Quick Convert? Start a 7-day free trial right inside the app — no credit card required, and zero charge when the trial ends."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 xl:shrink-0">
              <a
                href={WIZZLY_META.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onDownloadClick}
                className="wizzly-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold transition active:scale-[0.98]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                {isId ? "Unduh v1.0.1 & Mulai Trial" : "Download v1.0.1 & Try Free"}
              </a>
              <Link
                href="/pro"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <span>{isId ? "Lihat Harga Lifetime" : "Explore Pro & Pricing"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Clean Hairline-Divided Guarantee Strip */}
          <div className="mt-9 grid divide-y divide-[var(--border-hairline)] rounded-2xl border border-[#0F9F6E]/20 bg-[#0F9F6E]/[0.04] dark:border-[#34D399]/18 dark:bg-[#34D399]/[0.05] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {guarantees.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F9F6E]/12 text-[#0F9F6E] dark:bg-[#34D399]/15 dark:text-[#34D399]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 6-Card Airy Pro Capabilities Grid */}
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {proHighlights.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="tonal-tile flex items-start gap-3.5 rounded-2xl p-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feat.tint}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[14.5px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom 3-Step Trial Guide */}
          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-[13px] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Palette className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                {isId ? "Cara mulai trial:" : "How to start:"}
              </span>
              <span className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]">
                1. {isId ? "Install v1.0.1" : "Install v1.0.1"}
              </span>
              <span className="opacity-35">→</span>
              <span className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]">
                2. Settings → Wizzly Pro
              </span>
              <span className="opacity-35">→</span>
              <span className="rounded-lg bg-[#0F9F6E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F9F6E] dark:bg-[#34D399]/14 dark:text-[#34D399]">
                3. {isId ? "Klik Start 7-Day Free Trial" : "Click Start 7-Day Free Trial"}
              </span>
            </div>

            <Link
              href="/pro"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#2563EB] hover:underline dark:text-[#38BDF8]"
            >
              {isId ? "Suka? Upgrade sekali bayar (2 PC Lifetime)" : "Love it? One-time Lifetime (2 PCs)"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
