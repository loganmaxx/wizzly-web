"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bluetooth,
  Clipboard,
  MoonStar,
  ScanText,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
  Wifi,
} from "lucide-react";
import type { HomeCopy } from "@/components/home/homeCopy";
import { HomeDock } from "@/components/home/HomeDock";
import { Choices, LEAD, SECTION, SUBTITLE, TITLE } from "@/components/home/HomeParts";
import { prefersReducedMotion, useOnScreen } from "@/components/home/motion";

const CARD = "rounded-[28px] p-6 sm:p-8";

const GLASS_STYLES = [
  {
    pane: "border-white/55 bg-white/18 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_18px_40px_-14px_rgba(7,18,52,0.55)] backdrop-blur-[6px] backdrop-saturate-[1.75]",
    tile: "border-white/45 bg-white/24",
    accent: "bg-[#ffd24a] text-[#10204a]",
  },
  {
    pane: "border-white/35 bg-white/24 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_18px_36px_-14px_rgba(7,18,52,0.45)] backdrop-blur-[20px] backdrop-saturate-[1.3]",
    tile: "border-white/30 bg-white/22",
    accent: "bg-[#38bdf8] text-[#10204a]",
  },
  {
    pane: "border-white/15 bg-[#0e1528]/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_18px_36px_-14px_rgba(7,18,52,0.5)] backdrop-blur-[28px]",
    tile: "border-white/12 bg-white/10",
    accent: "bg-[#e4e4e7] text-[#10204a]",
  },
] as const;

const cell = (index: number) => `${(index / 12) * 100}% 0`;

const MINI_LABELS: Record<string, { song: string; room: string; review: string; release: string }> = {
  "en-US": { song: "Blue Night", room: "Mini Room", review: "10:00 Review", release: "14:00 Release" },
  "id-ID": { song: "Malam Biru", room: "Kamar Mini", review: "10:00 Review", release: "14:00 Rilis" },
  "ms-MY": { song: "Malam Biru", room: "Bilik Mini", review: "10:00 Semakan", release: "14:00 Keluaran" },
  "tr-TR": { song: "Mavi Gece", room: "Mini Oda", review: "10:00 İnceleme", release: "14:00 Yayın" },
  "zh-CN": { song: "蓝色夜晚", room: "迷你小屋", review: "10:00 评审", release: "14:00 发布" },
  "zh-HK": { song: "藍色夜晚", room: "迷你小屋", review: "10:00 評審", release: "14:00 發布" },
  "es-ES": { song: "Noche Azul", room: "Cuarto Mini", review: "10:00 Revisión", release: "14:00 Lanzamiento" },
  "pt-BR": { song: "Noite Azul", room: "Quarto Mini", review: "10:00 Revisão", release: "14:00 Lançamento" },
  "uk-UA": { song: "Синя ніч", room: "Міні-кімната", review: "10:00 Огляд", release: "14:00 Реліз" },
  "pl-PL": { song: "Błękitna noc", room: "Mini pokój", review: "10:00 Przegląd", release: "14:00 Wydanie" },
  "vi-VN": { song: "Đêm Xanh", room: "Phòng Mini", review: "10:00 Duyệt", release: "14:00 Phát hành" },
};

function getMiniLabels(locale: string) {
  return MINI_LABELS[locale] ?? MINI_LABELS["en-US"];
}

function DockProMiniPreview({ locale }: { locale: string }) {
  const mini = getMiniLabels(locale);
  return (
    <div className="flex flex-wrap items-end justify-center gap-3">
      <div className="flex items-center gap-2 rounded-2xl border border-white/25 bg-white/12 px-3 py-2.5 backdrop-blur-xl">
        <span className="h-9 w-9 rounded-xl bg-[#38bdf8]" />
        <span className="h-9 w-9 rounded-xl bg-[#22c55e]" />
        <span className="h-9 w-9 rounded-xl bg-[#f97316]" />
      </div>
      <div className="flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/12 px-3.5 py-2 text-white backdrop-blur-xl">
        <span className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#ff7a58] to-[#ffd24a]" />
        <div className="text-left leading-tight">
          <div className="text-xs font-bold">{mini.song}</div>
          <div className="text-[11px] text-white/75 tabular-nums">02:14 / 03:40</div>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-2xl border border-[#ffd24a]/60 bg-[#ffd24a]/20 px-3.5 py-1.5 text-white backdrop-blur-xl">
        <img
          src="/images/app/pets.webp"
          alt=""
          loading="lazy"
          className="pet-pose block max-w-none object-cover"
          style={
            {
              width: 34,
              height: 36,
              objectPosition: cell(4),
              "--pose": cell(4),
              "--other": cell(3),
            } as React.CSSProperties
          }
        />
        <div className="text-left leading-tight">
          <div className="text-xs font-bold text-[#ffd24a]">{mini.room}</div>
          <div className="text-[10px] text-white/85">3/3 ✓</div>
        </div>
      </div>
    </div>
  );
}

function LiquidGlassCard({ copy }: { copy: HomeCopy }) {
  const [styleIndex, setStyleIndex] = useState(0);
  const look = GLASS_STYLES[styleIndex];
  const glass = copy.features.glass;

  return (
    <div
      data-rise="0"
      className={`${CARD} flex min-w-0 flex-col justify-between gap-6 border border-[var(--band-border)] bg-[var(--bg-surface)]`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className={SUBTITLE}>{glass.title}</h3>
          <p className="mt-2 text-[15.5px] leading-[1.55] text-[var(--text-secondary)]">{glass.text}</p>
        </div>
        <Choices
          label={glass.title}
          className="flex flex-wrap gap-1.5"
          buttonClassName="tap min-h-9 rounded-full px-3.5 text-[13px] font-bold leading-5"
          activeClassName="bg-[#10204a] text-white dark:bg-white dark:text-[#09090b]"
          inactiveClassName="bg-[var(--tint-soft)] text-[var(--text-primary)] hover:bg-[var(--tint)]"
          options={glass.styles}
          value={styleIndex}
          onChange={setStyleIndex}
        />
      </div>

      <div className="relative flex h-[176px] items-center justify-center overflow-hidden rounded-[20px] bg-[#10245c] p-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-[#38bdf8]" />
          <div className="absolute right-4 top-2 h-28 w-28 rounded-full bg-[#ffd24a]" />
          <div className="absolute -bottom-8 left-1/3 h-36 w-44 rounded-full bg-[#ff7a58]" />
        </div>

        <div className={`relative w-full max-w-[330px] rounded-[18px] border p-4 text-white transition-all duration-300 ${look.pane}`}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[14px] font-bold leading-5">{glass.sampleTitle}</p>
              <p className="text-[12px] leading-4 text-white/80">{glass.sampleSub}</p>
            </div>
            <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-bold tracking-wide">
              {glass.styles[styleIndex]}
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <div className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[12px] font-bold ${look.accent}`}>
              <Wifi className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              <span>Wi-Fi</span>
            </div>
            <div className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[12px] font-semibold ${look.tile}`}>
              <Volume2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2.3} />
              <span>72%</span>
            </div>
            <div className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[12px] font-semibold ${look.tile}`}>
              <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={2.3} />
              <span>85%</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[13.5px] leading-5 text-[var(--text-secondary)]">{glass.note}</p>
    </div>
  );
}

const AI_PROVIDERS = ["Gemini", "OpenAI", "Anthropic", "OpenRouter", "DeepSeek", "Ollama"] as const;

function AiCompanionCard({ copy }: { copy: HomeCopy }) {
  const ai = copy.features.ai;

  return (
    <div
      data-rise="100"
      className={`${CARD} flex min-w-0 flex-col justify-between gap-6 border border-[var(--band-border)] bg-[var(--bg-surface)]`}
    >
      <div>
        <h3 className={SUBTITLE}>{ai.title}</h3>
        <p className="mt-2 text-[15.5px] leading-[1.55] text-[var(--text-secondary)]">{ai.text}</p>
      </div>

      <div className="rounded-[20px] border border-white/10 bg-[#0b0d14] p-4 text-white">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2 text-[13px] font-bold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563eb] text-white">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
            <span>Wizzly AI · BYOK</span>
          </div>
          <kbd className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/80">
            {ai.shortcut}
          </kbd>
        </div>

        <div className="mt-3 flex flex-col gap-2 text-[13px] leading-5">
          <div className="self-end rounded-2xl rounded-br-sm bg-[#2563eb] px-3.5 py-2 font-medium text-white">
            {ai.prompt}
          </div>
          <div className="rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2 text-white/90">
            {ai.reply}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {AI_PROVIDERS.map((provider) => (
            <span
              key={provider}
              className="rounded-full border border-white/12 bg-white/6 px-2.5 py-0.5 text-[11px] font-semibold text-white/85"
            >
              {provider}
            </span>
          ))}
        </div>
      </div>

      <p className="flex items-start gap-2 text-[13.5px] leading-5 text-[var(--text-secondary)]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1557e6] dark:text-[#ffd24a]" strokeWidth={2.4} />
        <span>{ai.note}</span>
      </p>
    </div>
  );
}

/** Cells of the pet sheet: the pose to show, the other pose, height in px, and the delay in seconds. */
const PETS: { pose: number; other: number; height: number; delay: number; wide?: boolean }[] = [
  { pose: 1, other: 2, height: 64, delay: 0 },
  { pose: 4, other: 3, height: 102, delay: 0.25 },
  { pose: 8, other: 7, height: 84, delay: 0.5 },
  { pose: 9, other: 10, height: 84, delay: 0.75, wide: true },
  { pose: 12, other: 11, height: 84, delay: 1, wide: true },
];

function Pets() {
  return (
    <div className="flex items-end justify-between gap-1 px-1" aria-hidden="true">
      {PETS.map(({ pose, other, height, delay, wide }) => (
        <span
          key={pose}
          className={`${pose === 1 ? "egg" : "pet"} ${wide ? "hidden sm:block" : "block"}`}
          style={{ animationDelay: `${delay}s` }}
        >
          <img
            src="/images/app/pets.webp"
            alt=""
            loading="lazy"
            className="pet-pose block max-w-none object-cover"
            style={
              {
                width: Math.round((height * 44) / 46),
                height,
                objectPosition: cell(pose),
                animationDelay: `${delay}s`,
                "--pose": cell(pose),
                "--other": cell(other),
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}

const SEARCHES = [
  { query: "spo", name: "Spotify", icon: "spotify" },
  { query: "chr", name: "Chrome", icon: "chrome" },
  { query: "1500*12", name: "18000", icon: null },
];

function SpotlightDemo({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  const [state, setState] = useState({ index: 0, length: SEARCHES[0].query.length, erasing: false });
  const search = SEARCHES[state.index];
  const complete = !state.erasing && state.length === search.query.length;

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    const wait = complete ? 2400 : state.erasing ? 55 : 125;
    const timer = setTimeout(() => {
      setState((s) => {
        if (complete) return { ...s, erasing: true };
        if (!s.erasing) return { ...s, length: s.length + 1 };
        if (s.length > 0) return { ...s, length: s.length - 1 };
        return { index: (s.index + 1) % SEARCHES.length, length: 0, erasing: false };
      });
    }, wait);
    return () => clearTimeout(timer);
  }, [visible, complete, state]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex flex-col rounded-[18px] border border-[var(--band-border)] bg-[var(--bg-canvas)] p-2 text-[var(--text-primary)]"
    >
      <div className="flex min-h-[48px] items-center gap-3 px-3 text-[18px] font-semibold">
        <Search className="h-5 w-5 text-[var(--text-secondary)]" strokeWidth={2.4} />
        <span>
          {search.query.slice(0, state.length)}
          <span className="caret ml-[3px] inline-block h-5 w-[3px] rounded-sm bg-[#2563eb] align-[-4px] dark:bg-[#ffd24a]" />
        </span>
      </div>
      <div
        className={`flex min-h-[54px] items-center gap-3 rounded-[12px] bg-[var(--tint-soft)] px-3 text-[16px] font-semibold transition-[opacity,transform] duration-300 ${
          complete ? "" : "translate-y-2 scale-[0.97] opacity-0"
        }`}
      >
        {search.icon ? (
          <img src={`/images/app/icons/${search.icon}.webp`} alt="" width={36} height={36} className="h-9 w-9" />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ffd24a] text-[22px] text-[#10204a]">
            =
          </span>
        )}
        {search.icon ? search.name : Number(search.name).toLocaleString(locale)}
        <span className="ml-auto text-[14px] font-medium text-[var(--text-secondary)]">
          {search.icon ? copy.features.app : copy.features.sum}
        </span>
      </div>
    </div>
  );
}

function QuickNavCard({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const [mode, setMode] = useState(0);
  const nav = copy.features.navCard;

  return (
    <div
      data-rise="100"
      className={`${CARD} flex min-w-0 flex-col justify-between gap-6 border border-[var(--band-border)] bg-[var(--bg-surface)]`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className={SUBTITLE}>{nav.title}</h3>
          <p className="mt-2 text-[15.5px] leading-[1.55] text-[var(--text-secondary)]">{nav.text}</p>
        </div>
        <Choices
          label={nav.title}
          className="flex flex-wrap gap-1.5"
          buttonClassName="tap min-h-9 rounded-full px-3.5 text-[13px] font-bold leading-5"
          activeClassName="bg-[#10204a] text-white dark:bg-white dark:text-[#09090b]"
          inactiveClassName="bg-[var(--tint-soft)] text-[var(--text-primary)] hover:bg-[var(--tint)]"
          options={nav.modes}
          value={mode}
          onChange={setMode}
        />
      </div>

      {mode === 0 ? (
        <div className="rounded-[20px] bg-[#ebf3ff] p-4 dark:bg-[#0b0b0f]">
          <SpotlightDemo copy={copy} locale={locale} />
        </div>
      ) : mode === 1 ? (
        <div className="flex h-[156px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#0b0d14] p-4 text-white">
          <div className="flex items-center justify-center gap-3">
            <div className="h-[70px] w-[66px] -rotate-6 rounded-xl border border-white/15 bg-white/10 opacity-60" />
            <div className="z-10 h-[88px] w-[132px] rounded-xl border-2 border-[#ffd24a] bg-[#16285a] p-2.5 shadow-xl">
              <div className="text-[11px] font-bold">VS Code — wizzly</div>
              <div className="mt-2 h-8 rounded-md bg-white/15" />
            </div>
            <div className="h-[70px] w-[66px] rotate-6 rounded-xl border border-white/15 bg-white/10 opacity-60" />
          </div>
          <p className="mt-2.5 text-[11.5px] text-white/65">{nav.curveHint}</p>
        </div>
      ) : (
        <div className="relative flex h-[156px] flex-col items-center justify-end overflow-hidden rounded-[20px] bg-[#0b0d14] pb-3.5 text-white">
          <div className="absolute left-1/2 top-0 flex h-[106px] w-[228px] -translate-x-1/2 items-end justify-center gap-3.5 rounded-b-full border-x border-b border-white/15 bg-black pb-4">
            <span className="h-8 w-8 -translate-y-3 rounded-lg bg-white/15" />
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563eb] text-sm font-black ring-2 ring-[#ffd24a]">
              W
            </span>
            <span className="h-8 w-8 -translate-y-3 rounded-lg bg-white/15" />
          </div>
          <p className="text-[11.5px] text-white/65">{nav.arcHint}</p>
        </div>
      )}
    </div>
  );
}

function ResizableWidgetMini({ locale }: { locale: string }) {
  const [ws, setWs] = useState(1);
  const mini = getMiniLabels(locale);
  const sampleDate = new Date(2026, 11, 29);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(sampleDate);
  const monthYear = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(sampleDate);

  return (
    <div className="flex h-[124px] flex-col items-center justify-between rounded-[18px] bg-[#ebf3ff] p-3 dark:bg-[#0b0b0f]">
      <div className="flex gap-1 text-[10px] font-bold">
        {["2×2", "4×2", "4×4"].map((lbl, i) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setWs(i)}
            className={`cursor-pointer rounded-full px-2.5 py-0.5 transition-colors ${
              ws === i
                ? "bg-[#10204a] text-white dark:bg-white dark:text-[#09090b]"
                : "bg-white/70 text-[#10204a] dark:bg-white/10 dark:text-[#a1a1aa]"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="my-auto">
        {ws === 0 ? (
          <div className="rounded-xl border border-dashed border-[#2563eb] bg-white px-4 py-2 text-center text-[#10204a] dark:bg-[#16161d] dark:text-white">
            <div className="text-lg font-black leading-none">29</div>
            <div className="text-[10px] opacity-65">{weekday}</div>
          </div>
        ) : ws === 1 ? (
          <div className="flex items-center gap-4 rounded-xl border border-dashed border-[#2563eb] bg-white px-4 py-2 text-[#10204a] dark:bg-[#16161d] dark:text-white">
            <div>
              <div className="text-lg font-black leading-none">29</div>
              <div className="text-[10px] opacity-65">{weekday}</div>
            </div>
            <div className="text-left text-[10.5px] leading-tight">
              <div className="font-bold">{mini.review}</div>
              <div className="opacity-65">{mini.release}</div>
            </div>
          </div>
        ) : (
          <div className="w-[196px] rounded-xl border border-dashed border-[#2563eb] bg-white px-3.5 py-2 text-[#10204a] dark:bg-[#16161d] dark:text-white">
            <div className="flex justify-between text-[10px] font-bold">
              <span>{monthYear}</span>
              <span className="text-[#2563eb] dark:text-[#ffd24a]">29</span>
            </div>
            <div className="mt-1 grid grid-cols-7 gap-0.5 text-center text-[9.5px] opacity-80">
              <span>26</span>
              <span>27</span>
              <span>28</span>
              <span className="rounded bg-[#ffd24a] font-black text-[#10204a]">29</span>
              <span>30</span>
              <span>31</span>
              <span>1</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniFeatureVisual({ index, locale }: { index: number; locale: string }) {
  switch (index) {
    case 0:
      return <ResizableWidgetMini locale={locale} />;

    case 1:
      return (
        <div
          aria-hidden="true"
          className="grid h-[124px] grid-cols-4 grid-rows-2 gap-1.5 rounded-[18px] bg-[#11131b] p-3 text-white"
        >
          <div className="col-span-2 flex items-center gap-2 rounded-xl bg-[#2563eb] px-2.5 text-[12px] font-bold">
            <Wifi className="h-4 w-4 shrink-0" strokeWidth={2.4} />
            <span className="truncate">Wi-Fi</span>
          </div>
          <div className="flex items-center justify-center rounded-xl bg-[#ffd24a] text-[#10204a]">
            <Bluetooth className="h-4 w-4" strokeWidth={2.4} />
          </div>
          <div className="row-span-2 flex flex-col items-center justify-end overflow-hidden rounded-xl bg-white/12 p-1">
            <div className="flex h-[70%] w-full flex-col items-center justify-end rounded-lg bg-[#38bdf8] pb-1.5 text-[#10204a]">
              <Volume2 className="h-3.5 w-3.5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="col-span-3 flex items-center gap-2 overflow-hidden rounded-xl bg-white/12 px-2.5">
            <Sun className="h-3.5 w-3.5 shrink-0 text-[#ffd24a]" strokeWidth={2.4} />
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[76%] rounded-full bg-[#ffd24a]" />
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div
          aria-hidden="true"
          className="relative flex h-[124px] flex-col items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-b from-[#0b0d14] to-[#131b30] px-3 py-2.5 text-white"
        >
          <div className="flex items-center justify-center gap-2">
            <div className="h-[58px] w-[54px] -rotate-6 scale-90 rounded-xl border border-white/15 bg-white/10 p-1.5 opacity-70" />
            <div className="z-10 h-[72px] w-[96px] rounded-xl border-2 border-[#ffd24a] bg-[#16285a] p-2 shadow-xl">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a58]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffd24a]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
              </div>
              <div className="mt-2 h-8 rounded-md bg-white/18" />
            </div>
            <div className="h-[58px] w-[54px] rotate-6 scale-90 rounded-xl border border-white/15 bg-white/10 p-1.5 opacity-70" />
          </div>
          <span className="mt-2 rounded-md bg-white/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/80">
            Alt + Tab
          </span>
        </div>
      );

    case 3:
      return (
        <div
          aria-hidden="true"
          className="relative flex h-[124px] flex-col items-center justify-between overflow-hidden rounded-[18px] bg-gradient-to-br from-[#141726] via-[#1b2242] to-[#271f3d] px-4 pb-3.5 pt-0 text-white"
        >
          <div className="flex items-center gap-2.5 rounded-b-2xl bg-black px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
          </div>
          <div className="w-full text-center leading-tight">
            <p className="text-[11px] font-semibold text-white/40">under the quiet night sky</p>
            <p className="font-display mt-1 text-[17px] font-bold tracking-tight">
              <span className="text-white/55">every </span>
              <span className="text-[#ffd24a]">word </span>
              <span className="text-white">lights up</span>
            </p>
            <p className="mt-1 text-[11px] font-semibold text-white/35">right on the beat</p>
          </div>
        </div>
      );

    case 4:
      return (
        <div
          aria-hidden="true"
          className="grid h-[124px] grid-cols-2 gap-2.5 rounded-[18px] bg-[#ebf3ff] p-3 dark:bg-[#0b0b0f]"
        >
          <div className="flex flex-col items-center justify-center rounded-xl bg-white p-2 dark:bg-[#16161d]">
            <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none">
              <circle cx="24" cy="24" r="18" stroke="currentColor" strokeOpacity="0.12" strokeWidth="5" />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="#2563eb"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="42 120"
                transform="rotate(-90 24 24)"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="#ffd24a"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="28 120"
                strokeDashoffset="-48"
                transform="rotate(-90 24 24)"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="#10b981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="24 120"
                strokeDashoffset="-82"
                transform="rotate(-90 24 24)"
              />
            </svg>
            <span className="mt-1 text-[11px] font-bold">Wi-Fi Drop</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#2563eb] bg-white p-2 text-center dark:bg-[#16161d]">
            <ScanText className="h-6 w-6 text-[#2563eb] dark:text-[#ffd24a]" strokeWidth={2.2} />
            <span className="mt-1.5 rounded bg-[#ffd24a]/45 px-1.5 py-0.5 font-mono text-[10px] font-bold">
              Grab Text
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div
          aria-hidden="true"
          className="flex h-[124px] flex-col justify-center gap-2 rounded-[18px] bg-[#ebf3ff] p-3 dark:bg-[#0b0b0f]"
        >
          <div className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold dark:bg-[#16161d]">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2563eb]/12 text-[#2563eb] dark:bg-white/10 dark:text-[#ffd24a]">
              <Clipboard className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
            <span className="truncate font-mono text-[11px]">wizzly.web.id/pro</span>
            <span className="ml-auto rounded-full bg-[#2563eb]/12 px-2 py-0.5 text-[10px] font-bold text-[#2563eb] dark:bg-white/10 dark:text-[#ffd24a]">
              Pin
            </span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-[#10204a] px-3 py-2 text-[12px] font-semibold text-white">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ffd24a] text-[#10204a]">
              <MoonStar className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
            <span>Maghrib</span>
            <span className="ml-auto font-mono text-[12px] font-bold text-[#ffd24a]">17:52</span>
          </div>
        </div>
      );
  }
}

export function HomeFeatures({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const text = copy.features;
  const [dockPro, setDockPro] = useState(false);

  return (
    <section id="features" className="bg-[var(--band-clean)] py-16 md:py-24">
      <div className={`${SECTION} flex flex-col gap-5`}>
        <div className="mx-auto max-w-[660px] pb-4 text-center">
          <h2 data-rise="0" className={TITLE}>
            {text.title}
          </h2>
          <p className={`${LEAD} mt-3`}>{text.subtitle}</p>
        </div>

        {/* Row 1: Full-width Interactive Dock Card (Free vs Dock Pro) */}
        <div
          data-rise="80"
          className={`${CARD} overflow-hidden bg-gradient-to-br from-[#1557e6] to-[#0e42b8] text-white dark:from-[#16378a] dark:to-[#10245c]`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-[540px]">
              <h3 className={SUBTITLE}>{text.dock[0]}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-white/80">{text.dock[1]}</p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/25 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDockPro(false)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                  !dockPro ? "bg-white text-[#10204a]" : "text-white/80 hover:text-white"
                }`}
              >
                {text.dockModes[0]}
              </button>
              <button
                type="button"
                onClick={() => setDockPro(true)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                  dockPro ? "bg-[#ffd24a] text-[#10204a]" : "text-white/80 hover:text-white"
                }`}
              >
                {text.dockModes[1]}
              </button>
            </div>
          </div>

          <div className="mt-7 flex min-h-[124px] items-end justify-center overflow-x-auto rounded-[20px] border border-white/15 bg-black/20 px-4 py-6">
            {dockPro ? (
              <DockProMiniPreview locale={locale} />
            ) : (
              <div className="flex h-[calc(var(--i)*1.75)] max-w-full items-end [--i:clamp(28px,4.8vw,64px)]">
                <HomeDock demo className="relative bg-[#0e2c74]" />
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Liquid Glass + Wizzly AI BYOK */}
        <div className="grid gap-5 lg:grid-cols-2">
          <LiquidGlassCard copy={copy} />
          <AiCompanionCard copy={copy} />
        </div>

        {/* Row 3: Yellow Habit Pets + Quick Navigation (Spotlight / Alt+Tab) */}
        <div className="grid gap-5 lg:grid-cols-2">
          <div data-rise="0" className={`${CARD} flex min-w-0 flex-col justify-between gap-7 bg-[#ffd24a] text-[#10204a]`}>
            <div>
              <h3 className={SUBTITLE}>{text.pets[0]}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-[#10204a]/80">{text.pets[1]}</p>
            </div>
            <Pets />
          </div>
          <QuickNavCard copy={copy} locale={locale} />
        </div>

        {/* Row 4: 6 Mini Visual Feature Cards */}
        <div className="grid gap-5 pt-3 md:grid-cols-2 lg:grid-cols-3">
          {text.more.map(([title, detail], index) => (
            <div
              key={title}
              data-rise="0"
              className="flex flex-col rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <MiniFeatureVisual index={index} locale={locale} />
              <h3 className="font-display mt-4 text-[19px] font-bold leading-6">{title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
