"use client";

import React from "react";
import { CloudSun, FileText } from "lucide-react";
import type { HomeCopy } from "@/components/home/homeCopy";
import { pageDock } from "@/components/home/HomeHero";
import { Dock, Icon, type IconName } from "@/components/home/HomeParts";
import { clockText, useNow } from "@/components/home/HomePreview";

const MORE_ICONS: IconName[] = ["download", "sliders", "sunrise", "clipboard"];

function Meter({ percent }: { percent: number }) {
  return (
    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#34D399]"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

function CardText({ text: [title, detail], light = false }: { text: [string, string]; light?: boolean }) {
  return (
    <div className="mt-auto pt-6">
      <h3
        className={`text-[20px] font-bold tracking-[-0.025em] ${
          light ? "text-white" : "text-[var(--text-primary)]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-1.5 text-[14.5px] leading-relaxed ${
          light ? "text-white/80" : "text-[var(--text-secondary)]"
        }`}
      >
        {detail}
      </p>
    </div>
  );
}

export function HomeFeatures({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const text = copy.features;
  const now = useNow();
  const prayerTime = (hour: number, minute: number) =>
    clockText(new Date(2024, 0, 1, hour, minute), locale);
  const cityTime = (zone: string) => (now ? clockText(now, locale, zone) : "—");

  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-2xl">
        <span className="section-eyebrow">Features</span>
        <h2 className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
          {text.title}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Widgets card */}
        <article className="surface-card flex flex-col overflow-hidden rounded-3xl p-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 rounded-2xl bg-gradient-to-br from-[#0B1528] via-[#102A5C] to-[#0E7490] p-4 text-white sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h3 className="flex items-center gap-1.5 text-[12px] font-semibold text-sky-200">
                <CloudSun className="h-3.5 w-3.5" />
                {text.weather}
              </h3>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-display text-[36px] font-bold leading-none tracking-[-0.04em]">
                  29°
                </span>
                <span className="text-[13px] text-white/80">{text.cloudy}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h3 className="text-[12px] font-semibold text-sky-200">{text.prayer}</h3>
              <ul className="mt-2 space-y-1 text-[13px]">
                <li className="flex justify-between text-white/80">
                  <span>{text.dhuhr}</span>
                  <span className="tabular-nums">{prayerTime(11, 54)}</span>
                </li>
                <li className="flex justify-between font-semibold text-[#7DD3FC]">
                  <span>{text.asr}</span>
                  <span className="tabular-nums">{prayerTime(15, 20)}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h3 className="text-[12px] font-semibold text-sky-200">{text.worldClock}</h3>
              <ul className="mt-2 space-y-1 text-[13px]">
                <li className="flex justify-between text-white/85">
                  <span>Tokyo</span>
                  <span className="tabular-nums">{cityTime("Asia/Tokyo")}</span>
                </li>
                <li className="flex justify-between text-white/85">
                  <span>London</span>
                  <span className="tabular-nums">{cityTime("Europe/London")}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h3 className="text-[12px] font-semibold text-sky-200">{text.system}</h3>
              <div className="mt-2 space-y-2 text-[12px] text-white/85">
                <div>
                  <div className="flex justify-between">
                    <span>CPU</span>
                    <span className="tabular-nums">14%</span>
                  </div>
                  <Meter percent={14} />
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>RAM</span>
                    <span className="tabular-nums">41%</span>
                  </div>
                  <Meter percent={41} />
                </div>
              </div>
            </div>
          </div>
          <CardText text={text.widgets} />
        </article>

        {/* Genie Effect card */}
        <article className="surface-card flex flex-col overflow-hidden rounded-3xl p-6 lg:col-span-5">
          <div className="relative flex min-h-[210px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#172554] via-[#2563EB] to-[#38BDF8] p-6">
            <div className="w-40 rounded-xl border border-white/25 bg-white/95 shadow-2xl transition-transform duration-500 hover:translate-y-12 hover:scale-50">
              <div className="flex items-center gap-1 border-b border-slate-200 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <div className="space-y-2 p-3">
                <div className="h-2 w-3/4 rounded bg-slate-200" />
                <div className="h-2 w-1/2 rounded bg-slate-200" />
              </div>
            </div>
            <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1528] text-white shadow-[0_0_0_6px_rgba(255,255,255,0.22)]">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <CardText text={text.genie} />
        </article>

        {/* Synced Lyrics card */}
        <article className="flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E172E] via-[#1E3A8A] to-[#0E7490] p-6 text-white shadow-[var(--surface-shadow)] lg:col-span-5">
          <div className="flex min-h-[190px] flex-col justify-center gap-2 rounded-2xl border border-white/10 bg-black/25 p-6 backdrop-blur-sm">
            <p className="font-display text-[24px] font-bold leading-tight tracking-[-0.03em] text-white sm:text-[28px]">
              {copy.preview.lyric[0]}
            </p>
            <p className="font-display text-[24px] font-bold leading-tight tracking-[-0.03em] text-white/40 sm:text-[28px]">
              {copy.preview.lyric[1]}
            </p>
          </div>
          <CardText text={text.lyrics} light />
        </article>

        {/* Dock & Shortcut card */}
        <article className="surface-card flex flex-col overflow-hidden rounded-3xl p-6 lg:col-span-7">
          <div className="flex min-h-[190px] flex-col items-center justify-center gap-6 overflow-x-auto rounded-2xl bg-gradient-to-br from-[#0B1528] via-[#1E40AF] to-[#0EA5E9] p-6">
            <div className="flex items-center gap-2">
              <kbd className="rounded-xl border border-slate-200/60 bg-white px-4 py-2 font-display text-[20px] font-bold text-[#0B1528] shadow-[0_4px_0_rgba(148,163,184,0.6),0_12px_24px_rgba(0,0,0,0.3)] sm:text-[24px]">
                Alt
              </kbd>
              <span className="text-lg font-semibold text-white/70">+</span>
              <kbd className="rounded-xl border border-slate-200/60 bg-white px-5 py-2 font-display text-[20px] font-bold text-[#0B1528] shadow-[0_4px_0_rgba(148,163,184,0.6),0_12px_24px_rgba(0,0,0,0.3)] sm:text-[24px]">
                {text.space}
              </kbd>
            </div>
            <Dock items={pageDock(copy)} decorative />
          </div>
          <CardText text={text.dock} />
        </article>
      </div>

      {/* 4 extra highlights */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {text.more.map(([title, detail], i) => (
          <div key={title} className="tonal-tile rounded-2xl p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
              <Icon name={MORE_ICONS[i]} className="h-4.5 w-4.5" />
            </span>
            <h3 className="mt-3.5 text-[15.5px] font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
              {detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
