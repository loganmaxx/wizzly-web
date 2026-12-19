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
        ? "Coba seluruh fitur Pro langsung di aplikasi Wizzly v1.0.0 dengan 1 klik."
        : "Unlock every Pro feature for 7 full days in 1 click inside Wizzly v1.0.0.",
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
    <section id="pro" className="mt-20 scroll-mt-24 sm:mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card relative overflow-hidden rounded-[28px] p-6 sm:p-9 lg:p-10"
      >
        {/* Subtle sapphire/emerald top aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#2878FF]/70 to-transparent dark:via-[#31C8FF]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2878FF]/10 blur-3xl dark:bg-[#31C8FF]/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#159B68]/10 blur-3xl dark:bg-[#38D996]/10"
        />

        <div className="relative z-10">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
                  <Sparkles className="h-3 w-3" />
                  {isId ? "Baru di v1.0.0 · Memperkenalkan Wizzly Pro" : "New in v1.0.0 · Introducing Wizzly Pro"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
                  <BadgeCheck className="h-3 w-3" />
                  {isId ? "Gratis 7 Hari · Tanpa CC · Nol Tagihan" : "7-Day Free Trial · No Card · Zero Auto-Charge"}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
                {isId ? "Kenalan dengan Wizzly Pro. " : "Meet Wizzly Pro. "}
                <span className="bg-gradient-to-r from-[#2878FF] via-[#159EDB] to-[#159B68] bg-clip-text text-transparent dark:from-[#4590FF] dark:via-[#31C8FF] dark:to-[#38D996]">
                  {isId ? "Coba gratis 7 hari dulu." : "Try it free for 7 days."}
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isId
                  ? "Fitur inti Wizzly Core tetap 100% gratis selamanya. Ingin naik kelas ke Multi-Monitor Dock & Notch, Top Menu Bar ala macOS, Window Tiling, Workspaces, & Quick Convert? Aktifkan trial gratis 7 hari langsung di dalam aplikasi — tanpa kartu kredit, dan tidak ada biaya apa pun ketika masa trial habis."
                  : "All Wizzly Core features stay 100% free forever. Want simultaneous Multi-Monitor Dock & Notch, a macOS-style Top Menu Bar, Window Tiling, Workspaces, and Quick Convert? Start a 7-day free trial right inside the app — no credit card required, and zero charge when the trial ends."}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={WIZZLY_META.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onDownloadClick}
                className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition active:scale-[0.98] sm:text-sm"
              >
                <ArrowDownToLine className="h-4 w-4" />
                {isId ? "Unduh v1.0.0 & Mulai Trial" : "Download v1.0.0 & Try Free"}
              </a>
              <Link
                href="/pro"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF] hover:text-[#2878FF] dark:hover:border-[#31C8FF] dark:hover:text-[#31C8FF] sm:text-sm"
              >
                <span>{isId ? "Lihat Harga Lifetime" : "Explore Pro & Pricing"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 3-Pillar Zero-Risk Free Trial Guarantee Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {guarantees.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-[#159B68]/25 bg-[#159B68]/[0.06] p-4 dark:border-[#38D996]/25 dark:bg-[#38D996]/[0.07]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#159B68]/15 text-[#159B68] dark:bg-[#38D996]/18 dark:text-[#38D996]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 6-Card Compact Pro Capabilities Grid */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {proHighlights.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 p-4 transition hover:border-[var(--border-strong)] dark:bg-[#1B2B49]/35"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${feat.tint}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom 3-Step Trial Guide + Lifetime Note */}
          <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-4 py-3.5 text-xs sm:flex-row sm:items-center dark:bg-[#080F24]/60">
            <div className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Palette className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                {isId ? "Cara mulai trial:" : "How to start:"}
              </span>
              <span className="rounded-lg bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]">
                1. {isId ? "Install v1.0.0" : "Install v1.0.0"}
              </span>
              <span className="opacity-40">→</span>
              <span className="rounded-lg bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]">
                2. Settings → Wizzly Pro
              </span>
              <span className="opacity-40">→</span>
              <span className="rounded-lg bg-[#159B68]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]">
                3. {isId ? "Klik Start 7-Day Free Trial" : "Click Start 7-Day Free Trial"}
              </span>
            </div>

            <Link
              href="/pro"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-[#2878FF] hover:underline dark:text-[#31C8FF]"
            >
              {isId ? "Suka? Upgrade sekali bayar (2 PC Lifetime)" : "Love it? One-time Lifetime (2 PCs)"}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
