"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bluetooth,
  Calculator,
  Calendar as CalendarIcon,
  Check,
  Clock,
  Disc3,
  Headphones,
  MessageCircle,
  Minimize2,
  Music,
  Search,
  Sparkles,
  StickyNote,
} from "lucide-react";
import type { Lang } from "@/data/wizzlyData";
import { DockAppSvg } from "@/components/AppIcons";

export function VisualShowcase({ lang }: { lang: Lang }) {
  return (
    <section id="features" className="mt-20 scroll-mt-24 sm:mt-24">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1e96fc] dark:text-[#38bdf8]">
            {lang === "id" ? "Kemampuan Inti" : "Core Capabilities"}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
            {lang === "id"
              ? "Performa native. Tanpa distraksi."
              : "Native speed. Zero visual clutter."}
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {lang === "id"
            ? "Dirender langsung dengan Win32, Direct2D, dan Direct3D11 agar tetap mulus di layar 60Hz hingga 144Hz+."
            : "Rendered natively via Win32, Direct2D, and Direct3D11 — staying effortlessly smooth from 60Hz to 144Hz+."}
        </p>
      </div>

      {/* Minimalist 4-Card Bento with Wizzly Icon Accent Dots */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <DesktopWidgetsCard lang={lang} />
        </div>
        <div className="lg:col-span-5">
          <GenieEffectCard lang={lang} />
        </div>
        <div className="lg:col-span-5">
          <NotchMorphCard lang={lang} />
        </div>
        <div className="lg:col-span-7">
          <DockAndSpotlightCard lang={lang} />
        </div>
      </div>
    </section>
  );
}

function BentoShell({
  eyebrow,
  accentDot,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  accentDot: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 transition hover:border-[var(--border-strong)] sm:p-6"
    >
      <div>
        <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span className={`h-2 w-2 rounded-full ${accentDot}`} />
          {eyebrow}
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
          {subtitle}
        </p>
      </div>

      {/* Sleek Midnight Indigo Mini-Stage (harmonizes with Wizzly Dock in both Light & Dark) */}
      <div className="relative mt-5 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#2a295c]/60 bg-gradient-to-b from-[#151434] to-[#0d0d22] shadow-inner">
        {children}
      </div>
    </motion.div>
  );
}

function DesktopWidgetsCard({ lang }: { lang: Lang }) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => ((s + 1) % 4) as 0 | 1 | 2 | 3);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <BentoShell
      eyebrow="Win32 + Direct2D"
      accentDot="bg-[#1e96fc]"
      title="4 Native Desktop Widgets"
      subtitle={
        lang === "id"
          ? "Clock Depth Effect, Vinyl Turntable, Calendar .ics, dan Sticky Memo To-Do native Direct2D dengan Magnetic Snap."
          : "Native Direct2D Depth Clock, Vinyl Turntable, .ics Calendar, and Sticky To-Do Memo with Magnetic Snap."
      }
    >
      <div className="absolute left-3 top-3 flex gap-1">
        {(["Clock", "Vinyl", "Calendar", "Memo"] as const).map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx as 0 | 1 | 2 | 3)}
            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
              step === idx
                ? "bg-[#38bdf8] text-[#0c1126]"
                : "bg-white/[0.07] text-indigo-200/70 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="clock"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex flex-col items-center"
          >
            <span className="flex items-center gap-1 font-mono text-[10px] text-indigo-200/75">
              <Clock className="h-3 w-3 text-[#38bdf8]" /> Liquid Glass Clock
            </span>
            <span className="mt-0.5 bg-gradient-to-b from-white to-indigo-200/60 bg-clip-text text-5xl font-bold tracking-tight text-transparent tabular-nums">
              09:41
            </span>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div
            key="vinyl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex items-center gap-3.5 rounded-2xl border border-white/14 bg-white/[0.07] px-4 py-3 backdrop-blur-md"
          >
            <div className="animate-spin-slow flex h-11 w-11 items-center justify-center rounded-full border border-indigo-300/30 bg-[#19183f]">
              <Disc3 className="h-5 w-5 text-[#38bdf8]" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-white">Vinyl Turntable</p>
              <p className="text-[11px] text-indigo-200/75">Nothing Light / Dark / Glass</p>
            </div>
          </motion.div>
        )}
        {step === 2 && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-white/14 bg-white/[0.07] px-4 py-3 backdrop-blur-md"
          >
            <CalendarIcon className="h-5 w-5 text-rose-400" />
            <div className="text-left">
              <p className="text-xs font-semibold text-white">Calendar &amp; Agenda</p>
              <p className="text-[11px] text-indigo-200/75">iCal (.ics) Sync Ready</p>
            </div>
          </motion.div>
        )}
        {step === 3 && (
          <motion.div
            key="memo"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-300/50 bg-amber-200 px-4 py-3 text-amber-950"
          >
            <StickyNote className="h-5 w-5" />
            <div className="text-left">
              <p className="text-xs font-bold">Sticky To-Do</p>
              <p className="flex items-center gap-1 text-[11px] font-medium">
                <Check className="h-3 w-3 text-emerald-700" /> Direct click-to-check
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BentoShell>
  );
}

function GenieEffectCard({ lang }: { lang: Lang }) {
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setMinimized((m) => !m), 2300);
    return () => clearInterval(id);
  }, []);

  return (
    <BentoShell
      eyebrow="GPU Direct3D11 + VSync"
      accentDot="bg-[#9b5cff]"
      title={lang === "id" ? "Animasi Genie Effect" : "VSync Genie Effect"}
      subtitle={
        lang === "id"
          ? "Minimize & restore melengkung tepat ke ikon Dock dengan akselerasi GPU Direct3D11 + DirectComposition."
          : "GPU-accelerated curved minimize & restore directly into Dock icons via Direct3D11 + DirectComposition."
      }
    >
      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#c084fc]/25 bg-[#c084fc]/12 px-2 py-0.5 font-mono text-[9px] font-medium text-[#e9d5ff]">
        <Minimize2 className="h-2.5 w-2.5" /> Direct3D11 VSync
      </span>

      <motion.div
        animate={
          minimized
            ? { scaleX: 0.16, scaleY: 0.12, y: 48, skewX: -18, opacity: 0.08 }
            : { scaleX: 1, scaleY: 1, y: -8, skewX: 0, opacity: 1 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setMinimized((m) => !m)}
        className="w-38 cursor-pointer rounded-xl border border-indigo-300/20 bg-[#1c1b42] p-2.5 shadow-xl"
      >
        <div className="mb-2 flex items-center justify-between">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c084fc]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          </div>
          <span className="font-mono text-[8px] text-indigo-200/60">genie.rs</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-2/3 rounded bg-white/30" />
          <div className="h-1.5 w-full rounded bg-indigo-200/18" />
          <div className="h-1.5 w-4/5 rounded bg-indigo-200/12" />
        </div>
      </motion.div>

      <div className="absolute bottom-2.5 flex items-center gap-1.5 rounded-xl border border-indigo-300/20 bg-[#1a193f]/90 px-2.5 py-1">
        <div className="h-5 w-5 overflow-hidden rounded-md">
          <DockAppSvg id="explorer" />
        </div>
        <div className="h-5 w-5 overflow-hidden rounded-md ring-1 ring-[#c084fc]">
          <DockAppSvg id="vscode" />
        </div>
        <div className="h-5 w-5 overflow-hidden rounded-md">
          <DockAppSvg id="spotify" />
        </div>
      </div>
    </BentoShell>
  );
}

function NotchMorphCard({ lang }: { lang: Lang }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhase((p) => ((p + 1) % 3) as 0 | 1 | 2);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <BentoShell
      eyebrow="Dynamic Island"
      accentDot="bg-[#22c55e]"
      title={lang === "id" ? "Notch, Karaoke & File Shelf" : "Notch, Karaoke & File Shelf"}
      subtitle={
        lang === "id"
          ? "Kontrol media, lirik karaoke 8-arah, jadwal sholat, privacy Mic/Cam, file shelf & clipboard."
          : "Media switcher, floating karaoke lyrics, prayer times, Mic/Cam privacy, file shelf & clipboard."
      }
    >
      <div className="relative z-10 flex items-center justify-center rounded-2xl border border-indigo-300/20 bg-[#0b0b1c] px-4 py-3 shadow-2xl">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="music"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#38bdf8] to-[#9b5cff] text-white">
                <Music className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">Midnight Obsidian</p>
                <p className="flex items-center gap-1 text-[10px] text-indigo-200/75">
                  <Sparkles className="h-2.5 w-2.5 text-[#fbbf24]" /> Floating Karaoke
                </p>
              </div>
              <div className="flex h-4 items-end gap-0.5 pl-1">
                <span className="animate-eq-1 h-4 w-0.5 rounded-full bg-[#4ade80]" />
                <span className="animate-eq-2 h-4 w-0.5 rounded-full bg-[#38bdf8]" />
                <span className="animate-eq-3 h-4 w-0.5 rounded-full bg-[#c084fc]" />
                <span className="animate-eq-4 h-4 w-0.5 rounded-full bg-[#fbbf24]" />
              </div>
            </motion.div>
          )}
          {phase === 1 && (
            <motion.div
              key="tws"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <Headphones className="h-5 w-5 text-[#38bdf8]" />
              <div className="text-left">
                <p className="text-xs font-semibold text-white">AirPods Pro</p>
                <p className="font-mono text-[10px] text-[#4ade80]">Connected • 92%</p>
              </div>
              <Bluetooth className="h-3.5 w-3.5 text-indigo-300/75" />
            </motion.div>
          )}
          {phase === 2 && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <MessageCircle className="h-5 w-5 text-[#4ade80]" />
              <div className="text-left">
                <p className="text-xs font-semibold text-white">WhatsApp • Raka</p>
                <p className="text-[10px] text-indigo-200/75">Update v0.1.4 smooth banget!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BentoShell>
  );
}

function DockAndSpotlightCard({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<"dock" | "spotlight">("dock");

  useEffect(() => {
    const id = setInterval(() => setMode((m) => (m === "dock" ? "spotlight" : "dock")), 3400);
    return () => clearInterval(id);
  }, []);

  const icons = [
    { id: "explorer", cls: "animate-dock-bob-0" },
    { id: "edge", cls: "animate-dock-bob-1" },
    { id: "vscode", cls: "animate-dock-bob-2" },
    { id: "spotify", cls: "animate-dock-bob-3" },
  ];

  return (
    <BentoShell
      eyebrow="Adaptive Dock • Spaces • Alt+Space"
      accentDot="bg-[#f59e0b]"
      title={lang === "id" ? "Liquid Dock, Multi-Profile & Spotlight" : "Liquid Dock, Multi-Profile & Spotlight"}
      subtitle={
        lang === "id"
          ? "Pemisahan multi-profile browser, klik kanan Start (Win+X) & Spaces (Win+D), slide auto-hide halus, dan Alt+Space Spotlight."
          : "Multi-profile browser icons, Start (Win+X) & Spaces (Win+D) quick actions, smooth slide auto-hide, and Alt+Space Spotlight."
      }
    >
      <div className="absolute left-3 top-3 flex gap-1">
        <button
          type="button"
          onClick={() => setMode("dock")}
          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
            mode === "dock"
              ? "bg-[#fbbf24] text-[#161533]"
              : "bg-white/[0.07] text-indigo-200/70 hover:text-white"
          }`}
        >
          Liquid Dock
        </button>
        <button
          type="button"
          onClick={() => setMode("spotlight")}
          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
            mode === "spotlight"
              ? "bg-[#fbbf24] text-[#161533]"
              : "bg-white/[0.07] text-indigo-200/70 hover:text-white"
          }`}
        >
          Alt+Space
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === "dock" ? (
          <motion.div
            key="dock-view"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex items-end gap-2.5 rounded-2xl border border-indigo-300/22 bg-[#1c1b44]/85 px-4 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            {icons.map((item) => (
              <div
                key={item.id}
                className={`${item.cls} h-10 w-10 overflow-hidden rounded-xl shadow-md`}
              >
                <DockAppSvg id={item.id} />
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="spotlight-view"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 w-[80%] max-w-xs rounded-2xl border border-indigo-300/20 bg-[#11102a] p-3 shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Search className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span className="font-mono text-xs text-white">128 * 4</span>
              <span className="ml-auto rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[9px] text-indigo-200/75">
                Alt+Space
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-white/[0.06] px-2.5 py-1.5">
              <Calculator className="h-3.5 w-3.5 text-[#fbbf24]" />
              <span className="font-mono text-xs font-semibold text-white">= 512</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BentoShell>
  );
}
