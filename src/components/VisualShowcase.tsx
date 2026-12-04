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
import type { Lang } from "@/lib/i18n";
import { UI_COPY } from "@/data/translations/uiCopy";
import { DockAppSvg } from "@/components/AppIcons";

export function VisualShowcase({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang]?.showcase ?? UI_COPY.en.showcase;
  return (
    <section id="features" className="mt-20 scroll-mt-24 sm:mt-24">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2878FF] dark:text-[#31C8FF]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
            {copy.title}
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {copy.subtitle}
        </p>
      </div>

      {/* Minimalist 4-Card Bento with Wizzly Icon Accent Dots */}
      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <DesktopWidgetsCard lang={lang} />
        </div>
        <div className="md:col-span-5">
          <GenieEffectCard lang={lang} />
        </div>
        <div className="md:col-span-5">
          <NotchMorphCard lang={lang} />
        </div>
        <div className="md:col-span-7">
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

      {/* Sleek Deep Navy Mini-Stage (harmonizes with Wizzly Dock in both Light & Dark) */}
      <div className="relative mt-5 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#263957] bg-gradient-to-b from-[#111D38] to-[#080F24] shadow-inner">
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

  const copy = UI_COPY[lang]?.showcase ?? UI_COPY.en.showcase;
  return (
    <BentoShell
      eyebrow="Win32 + Direct2D"
      accentDot="bg-[#2878FF]"
      title="4 Native Desktop Widgets"
      subtitle={copy.widgetsSub}
    >
      <div className="absolute left-3 top-3 flex gap-1">
        {(["Clock", "Vinyl", "Calendar", "Memo"] as const).map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx as 0 | 1 | 2 | 3)}
            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
              step === idx
                ? "bg-[#31C8FF] text-[#080F24]"
                : "bg-white/[0.07] text-[#AAB9D4] hover:text-[#F5F8FF]"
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
            <span className="flex items-center gap-1 font-mono text-[10px] text-[#AAB9D4]">
              <Clock className="h-3 w-3 text-[#31C8FF]" /> Liquid Glass Clock
            </span>
            <span className="mt-0.5 bg-gradient-to-b from-[#F5F8FF] to-[#AAB9D4]/75 bg-clip-text text-5xl font-bold tracking-tight text-transparent tabular-nums">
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
            <div className="animate-spin-slow flex h-11 w-11 items-center justify-center rounded-full border border-[#263957] bg-[#1B2B49]">
              <Disc3 className="h-5 w-5 text-[#31C8FF]" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-[#F5F8FF]">Vinyl Turntable</p>
              <p className="text-[11px] text-[#AAB9D4]">Nothing Light / Dark / Glass</p>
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

  const copy = UI_COPY[lang]?.showcase ?? UI_COPY.en.showcase;
  return (
    <BentoShell
      eyebrow="GPU Direct3D11 + VSync"
      accentDot="bg-[#31C8FF]"
      title={copy.genieTitle}
      subtitle={copy.genieSub}
    >
      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#31C8FF]/25 bg-[#2878FF]/18 px-2 py-0.5 font-mono text-[9px] font-medium text-[#31C8FF]">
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
        className="w-38 cursor-pointer rounded-xl border border-[#263957] bg-[#1B2B49] p-2.5 shadow-xl"
      >
        <div className="mb-2 flex items-center justify-between">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#31C8FF]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#2878FF]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#38D996]" />
          </div>
          <span className="font-mono text-[8px] text-[#AAB9D4]/75">genie.rs</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-2/3 rounded bg-white/30" />
          <div className="h-1.5 w-full rounded bg-[#AAB9D4]/22" />
          <div className="h-1.5 w-4/5 rounded bg-[#AAB9D4]/14" />
        </div>
      </motion.div>

      <div className="absolute bottom-2.5 flex items-center gap-1.5 rounded-xl border border-[#263957] bg-[#111D38]/95 px-2.5 py-1">
        <div className="h-5 w-5 overflow-hidden rounded-md">
          <DockAppSvg id="explorer" />
        </div>
        <div className="h-5 w-5 overflow-hidden rounded-md ring-1 ring-[#31C8FF]">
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

  const copy = UI_COPY[lang]?.showcase ?? UI_COPY.en.showcase;
  return (
    <BentoShell
      eyebrow="Dynamic Island"
      accentDot="bg-[#38D996]"
      title={copy.notchTitle}
      subtitle={copy.notchSub}
    >
      <div className="relative z-10 flex items-center justify-center rounded-2xl border border-[#263957] bg-[#080F24] px-4 py-3 shadow-2xl">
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
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#31C8FF] to-[#2878FF] text-white">
                <Music className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-[#F5F8FF]">Midnight Sapphire</p>
                <p className="flex items-center gap-1 text-[10px] text-[#AAB9D4]">
                  <Sparkles className="h-2.5 w-2.5 text-[#FFBD59]" /> Floating Karaoke
                </p>
              </div>
              <div className="flex h-4 items-end gap-0.5 pl-1">
                <span className="animate-eq-1 h-4 w-0.5 rounded-full bg-[#38D996]" />
                <span className="animate-eq-2 h-4 w-0.5 rounded-full bg-[#31C8FF]" />
                <span className="animate-eq-3 h-4 w-0.5 rounded-full bg-[#4590FF]" />
                <span className="animate-eq-4 h-4 w-0.5 rounded-full bg-[#FFBD59]" />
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
              <Headphones className="h-5 w-5 text-[#31C8FF]" />
              <div className="text-left">
                <p className="text-xs font-semibold text-[#F5F8FF]">AirPods Pro</p>
                <p className="font-mono text-[10px] text-[#38D996]">Connected • 92%</p>
              </div>
              <Bluetooth className="h-3.5 w-3.5 text-[#AAB9D4]" />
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
              <MessageCircle className="h-5 w-5 text-[#38D996]" />
              <div className="text-left">
                <p className="text-xs font-semibold text-[#F5F8FF]">WhatsApp • Raka</p>
                <p className="text-[10px] text-[#AAB9D4]">Update v0.1.4 smooth banget!</p>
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

  const copy = UI_COPY[lang]?.showcase ?? UI_COPY.en.showcase;
  return (
    <BentoShell
      eyebrow="Adaptive Dock • Spaces • Alt+Space"
      accentDot="bg-[#FFBD59]"
      title={copy.dockTitle}
      subtitle={copy.dockSub}
    >
      <div className="absolute left-3 top-3 flex gap-1">
        <button
          type="button"
          onClick={() => setMode("dock")}
          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
            mode === "dock"
              ? "bg-[#2878FF] text-[#F5F8FF]"
              : "bg-white/[0.07] text-[#AAB9D4] hover:text-[#F5F8FF]"
          }`}
        >
          Liquid Dock
        </button>
        <button
          type="button"
          onClick={() => setMode("spotlight")}
          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
            mode === "spotlight"
              ? "bg-[#2878FF] text-[#F5F8FF]"
              : "bg-white/[0.07] text-[#AAB9D4] hover:text-[#F5F8FF]"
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
            className="mt-4 flex items-end gap-2.5 rounded-2xl border border-[#263957] bg-[#1B2B49]/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl"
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
            className="mt-4 w-[80%] max-w-xs rounded-2xl border border-[#263957] bg-[#111D38] p-3 shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-[#263957] pb-2">
              <Search className="h-3.5 w-3.5 text-[#31C8FF]" />
              <span className="font-mono text-xs text-[#F5F8FF]">128 * 4</span>
              <span className="ml-auto rounded bg-[#1B2B49] px-1.5 py-0.5 font-mono text-[9px] text-[#AAB9D4]">
                Alt+Space
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-[#1B2B49]/75 px-2.5 py-1.5">
              <Calculator className="h-3.5 w-3.5 text-[#FFBD59]" />
              <span className="font-mono text-xs font-semibold text-[#F5F8FF]">= 512</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BentoShell>
  );
}
