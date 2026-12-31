"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import type { HomeCopy } from "@/components/home/homeCopy";
import { HomeDock } from "@/components/home/HomeDock";
import { BUTTON, Choices, LEAD, SECTION, SmartLink, TABS } from "@/components/home/HomeParts";
import { Mascot } from "@/components/home/Mascot";
import { prefersReducedMotion, useOnScreen } from "@/components/home/motion";
import { useDownloadTotal } from "@/lib/downloadStats";
import type { Lang } from "@/lib/i18n";

const VIEWS = ["music", "focus", "drop"] as const;
const CHANGE_MS = 4200;

const petCell = (index: number) => `${(index / 12) * 100}% 0`;

interface HeroPetSpec {
  id: string;
  pose: number;
  other: number;
  height: number;
  delay: number;
  flip?: boolean;
  className: string;
}

/** Asymmetric, organic placement of Wizzly's 8-bit characters around the yellow Hero. */
const SCATTERED_HERO_PETS: HeroPetSpec[] = [
  // High-left egg, tilted wobble
  { id: "egg-tl", pose: 1, other: 2, height: 48, delay: 0.15, className: "hidden lg:block left-[4%] top-8" },
  // Mid-left pixel cat, slightly lower
  { id: "cat-ml", pose: 4, other: 3, height: 86, delay: 0.45, className: "hidden md:block left-[2%] top-[186px]" },
  // Upper-right frog/panda, flipped to face inward
  { id: "frog-tr", pose: 8, other: 7, height: 68, delay: 0.85, flip: true, className: "hidden md:block right-[5%] top-12" },
  // Lower-right penguin, tucked slightly more inward
  { id: "peng-mr", pose: 12, other: 11, height: 62, delay: 1.25, className: "hidden xl:block right-[9%] top-[224px]" },
];

function HeroPet({
  pose,
  other,
  height,
  delay,
  flip = false,
  className = "",
}: {
  pose: number;
  other: number;
  height: number;
  delay: number;
  flip?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`${pose === 1 ? "egg" : "pet"} pointer-events-none select-none ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <img
        src="/images/app/pets.webp"
        alt=""
        className={`pet-pose block max-w-none object-cover ${flip ? "-scale-x-100" : ""}`}
        style={
          {
            width: Math.round((height * 44) / 46),
            height,
            objectPosition: petCell(pose),
            animationDelay: `${delay}s`,
            "--pose": petCell(pose),
            "--other": petCell(other),
          } as React.CSSProperties
        }
      />
    </span>
  );
}

/** The bars next to the song, which move over the ones in the picture: x, y, height, delay. */
const BARS: Record<"id" | "en", [number, number, number, number][]> = {
  id: [[70, 348, 16, -0.2], [80.3, 345, 22, -0.55], [90.6, 345, 22, -0.1], [101, 348, 16, -0.7], [111.5, 342, 28, -0.4]],
  en: [[70, 345, 21, -0.2], [80.3, 347, 18, -0.55], [90.6, 342, 27, -0.1], [101, 349, 13, -0.7], [111.5, 340, 31, -0.4]],
};

function Notch({ view, copy, art }: { view: number; copy: HomeCopy; art: "id" | "en" }) {
  const alt = copy.notch.alts[view];
  const src = `/images/app/notch-${VIEWS[view]}-${art}.webp`;

  if (VIEWS[view] === "music") {
    return (
      <div className="notch-in absolute left-1/2 top-0 h-[164px] w-64 -translate-x-1/2 overflow-hidden rounded-b-[22px] md:h-auto md:w-[min(94%,640px)]">
        {/* On phones only the song shows, not the lyrics next to it. */}
        <div className="relative w-[533px] md:w-full">
          <img src={src} alt={alt} width={1391} height={428} className="block h-auto w-full max-w-none" />
          <svg viewBox="0 0 1391 428" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <rect x="64" y="338" width="54" height="36" fill={art === "id" ? "#101925" : "#6f3835"} />
            {BARS[art].map(([x, y, height, delay]) => (
              <rect
                key={x}
                x={x - 3}
                y={y}
                width="6"
                height={height}
                rx="3"
                fill={art === "id" ? "#5e9bfa" : "#ff7a58"}
                className="music-bar"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (VIEWS[view] === "focus") {
    return (
      <img
        src={src}
        alt={alt}
        width={879}
        height={501}
        className="notch-in absolute left-1/2 top-0 h-auto w-[min(80%,400px)] -translate-x-1/2"
      />
    );
  }

  return (
    <>
      <img
        src="/images/app/photos.webp"
        alt=""
        width={632}
        height={676}
        className="photo-fly absolute left-[44%] top-[-6%] h-auto w-[13%] min-w-[84px] opacity-0"
      />
      <img
        src={src}
        alt={alt}
        width={art === "id" ? 683 : 991}
        height={art === "id" ? 88 : 458}
        className="notch-in absolute left-1/2 top-0 h-auto w-[min(86%,440px)] -translate-x-1/2"
        style={{ animationDelay: "750ms" }}
      />
    </>
  );
}

export function HomeHero({
  copy,
  lang,
  locale,
  onDownload,
}: {
  copy: HomeCopy;
  lang: Lang;
  locale: string;
  onDownload: () => void;
}) {
  const art = lang === "id" ? "id" : "en";
  const [view, setView] = useState(0);
  const [picked, setPicked] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(desktopRef);
  const totalDownloads = useDownloadTotal();

  useEffect(() => {
    if (picked || !visible || prefersReducedMotion()) return;
    const timer = setTimeout(() => setView((current) => (current + 1) % VIEWS.length), CHANGE_MS);
    return () => clearTimeout(timer);
  }, [view, picked, visible]);

  return (
    <>
      <section id="top" className="hero-wizzly-yellow relative overflow-x-clip pt-24 md:pt-28">
        <div aria-hidden="true" className="hero-pixel-dots pointer-events-none absolute inset-0" />

        <div className={`${SECTION} relative z-10 flex flex-col items-center gap-6 pb-10 md:pb-14`}>
          {SCATTERED_HERO_PETS.map((pet) => (
            <HeroPet
              key={pet.id}
              pose={pet.pose}
              other={pet.other}
              height={pet.height}
              delay={pet.delay}
              flip={pet.flip}
              className={`absolute ${pet.className}`}
            />
          ))}

          {/* Original Wizzly Notch & Dock sticker headline */}
          <h1
            aria-label={copy.hero.title}
            className="display hero-in relative z-10 flex max-w-[820px] flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[clamp(34px,5.2vw,64px)] leading-[1.08] tracking-[-0.035em]"
          >
            <span className="inline-flex -rotate-1 items-center gap-2.5 rounded-full bg-[#0c1222] px-5 py-1.5 text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] dark:border dark:border-white/16 dark:bg-[#141418] sm:px-6">
              <span className="h-3 w-3 rounded-full bg-[#38bdf8]" aria-hidden="true" />
              <span>Notch</span>
            </span>
            <span>{copy.hero.titleAnd}</span>
            <span className="inline-flex rotate-1 items-center rounded-[20px] bg-[#2563eb] px-5 py-1.5 text-white shadow-[0_10px_24px_rgba(37,99,235,0.26)] sm:px-6">
              Dock
            </span>
            <span className="mt-1 block w-full">{copy.hero.titleFor}</span>
          </h1>

          <p
            className={`${LEAD} hero-in relative z-10 -mt-2 max-w-[540px] font-medium !text-[#10204a]/80 dark:!text-[#a1a1aa] md:text-[19px]`}
            style={{ animationDelay: "180ms" }}
          >
            {copy.hero.intro}
          </p>

          {/* Microsoft Store (Recommended) + Direct Download (.exe) CTAs */}
          <div
            className="hero-in relative z-10 mt-1 flex w-full max-w-[520px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
            style={{ animationDelay: "260ms" }}
          >
            <SmartLink
              href={WIZZLY_META.msStoreUrl}
              className={`${BUTTON} px-5 sm:px-7 bg-[#10204a] text-white shadow-[0_12px_28px_rgba(16,32,74,0.24)] hover:bg-[#19306b] dark:bg-white dark:text-[#09090b] dark:shadow-[0_10px_26px_rgba(255,255,255,0.08)] dark:hover:bg-[#e4e4e7]`}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
                <rect x="1.5" y="1.5" width="7.5" height="7.5" rx="1.2" fill="#f25022" />
                <rect x="11" y="1.5" width="7.5" height="7.5" rx="1.2" fill="#7fba00" />
                <rect x="1.5" y="11" width="7.5" height="7.5" rx="1.2" fill="#00a4ef" />
                <rect x="11" y="11" width="7.5" height="7.5" rx="1.2" fill="#ffb900" />
              </svg>
              <span className="whitespace-nowrap">{copy.hero.ctaStore}</span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#ffd24a] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.04em] text-[#10204a] dark:bg-[#10204a] dark:text-[#ffd24a]">
                {copy.hero.storeRecommended}
              </span>
            </SmartLink>
            <SmartLink
              href={WIZZLY_META.downloadUrl}
              onClick={onDownload}
              className={`${BUTTON} bg-white text-[#10204a] shadow-[0_10px_24px_rgba(16,32,74,0.1)] hover:bg-white/90 dark:border dark:border-white/14 dark:bg-[#141418] dark:text-[#fafafa] dark:shadow-none dark:hover:bg-[#1c1c22]`}
            >
              <Download className="h-5 w-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
              <span>{copy.hero.cta}</span>
            </SmartLink>
          </div>

          {/* Clean, tight metadata & quick links */}
          <p
            className="hero-in relative z-10 -mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[14px] font-medium leading-6 text-[#10204a]/75 dark:text-[#71717a]"
            style={{ animationDelay: "320ms" }}
          >
            <span>{copy.hero.badge}</span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <SmartLink
              href="#pricing"
              className="whitespace-nowrap font-bold text-[#10204a] underline decoration-[#10204a]/40 underline-offset-4 hover:decoration-[#10204a] dark:text-[#e4e4e7] dark:decoration-white/30 dark:hover:decoration-white"
            >
              {copy.hero.plans}
            </SmartLink>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <SmartLink
              href="#whats-new"
              className="whitespace-nowrap font-bold text-[#10204a] underline decoration-[#10204a]/40 underline-offset-4 hover:decoration-[#10204a] dark:text-[#e4e4e7] dark:decoration-white/30 dark:hover:decoration-white"
            >
              {copy.hero.badgeLink}
            </SmartLink>
          </p>

          {/* Desktop preview with asymmetrically perched 8-bit characters on top edge */}
          <div className="hero-in relative mt-4 w-full" style={{ animationDelay: "400ms" }}>
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-20 -mb-2.5 flex items-end justify-between px-4 sm:px-10"
            >
              <div className="ml-[4%] flex items-end gap-2 sm:ml-[10%]">
                <HeroPet pose={9} other={10} height={56} delay={0.6} />
                <HeroPet pose={1} other={2} height={36} delay={1.05} className="hidden sm:inline-block" />
              </div>
              <div className="mr-[2%] flex items-end gap-1.5 sm:mr-[7%]">
                <HeroPet pose={4} other={3} height={46} delay={0.25} flip className="inline-block md:hidden" />
                <HeroPet pose={12} other={11} height={54} delay={0.95} flip />
              </div>
            </div>

            <div
              id="preview"
              ref={desktopRef}
              className="cat relative h-[var(--h)] w-full overflow-hidden rounded-[32px] border border-black/10 bg-[#a9ccfa] shadow-[0_24px_60px_-20px_rgba(16,32,74,0.34)] [--h:clamp(400px,47vw,620px)] [--w:max(100%,calc(var(--h)*1.777))] dark:border-white/12 dark:bg-[#111216] dark:shadow-[0_26px_64px_-20px_rgba(0,0,0,0.75)]"
            >
              <div className="absolute left-[calc((100%-var(--w))*0.74)] top-1/2 w-[var(--w)] -translate-y-1/2 dark:opacity-90">
                <Mascot alt={copy.notch.wallpaperAlt} />
              </div>
              <img
                src={`/images/app/habit-${art}.webp`}
                alt={copy.notch.habitAlt}
                width={670}
                height={924}
                className="absolute bottom-[25%] left-[4%] hidden h-auto w-[17%] rounded-[18px] md:block"
              />
              <Notch key={VIEWS[view]} view={view} copy={copy} art={art} />
              <HomeDock className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#14213d] [--i:clamp(26px,4.2vw,56px)] dark:border dark:border-white/15 dark:bg-white/10 dark:backdrop-blur-2xl" />
            </div>
          </div>

          <Choices
            label={copy.notch.label}
            className={TABS.className}
            buttonClassName={TABS.buttonClassName}
            activeClassName="bg-[#10204a] text-white dark:bg-white dark:text-[#09090b]"
            inactiveClassName="bg-white/65 text-[#10204a] hover:bg-white/85 dark:border dark:border-white/10 dark:bg-[#141418] dark:text-[#a1a1aa] dark:hover:text-white"
            options={copy.notch.tabs}
            value={view}
            onChange={(index) => {
              setPicked(true);
              setView(index);
            }}
          />
        </div>

        {/* Bottom-left & bottom-right corners curving outward (matches SubpageHero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-8 w-full rounded-t-[32px] bg-[var(--band-clean)] sm:h-10 sm:rounded-t-[44px] dark:border-t dark:border-[var(--band-border)]"
        />
      </section>

      {/* Unified 4-Fact Proof Strip */}
      <div className="bg-[var(--band-clean)] px-4 pt-10 sm:px-8 md:pt-12 xl:px-10">
        <div className="mx-auto grid max-w-[1120px] grid-cols-2 overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] lg:grid-cols-4">
          <div className="p-5 text-center sm:p-6">
            <div className="font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">
              {totalDownloads.toLocaleString(locale)}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {copy.proof.downloadsLabel}
            </div>
          </div>
          <div className="border-l border-[var(--band-border)] p-5 text-center sm:p-6">
            <div className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {copy.proof.sizeValue}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {copy.proof.sizeLabel}
            </div>
          </div>
          <div className="border-t border-[var(--band-border)] p-5 text-center sm:p-6 lg:border-l lg:border-t-0">
            <div className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {copy.proof.ramValue}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {copy.proof.ramLabel}
            </div>
          </div>
          <div className="border-l border-t border-[var(--band-border)] p-5 text-center sm:p-6 lg:border-t-0">
            <div className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {copy.proof.langsValue}
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {copy.proof.langsLabel}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
