"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices, SmartLink } from "@/components/home/HomeParts";

/** Left, top, width, and height of each window, in percent of the screen. */
const LAYOUTS: { name: string; windows: [number, number, number, number][] }[] = [
  { name: "½ + ½", windows: [[0, 0, 50, 100], [50, 0, 50, 100]] },
  { name: "⅔ + ⅓", windows: [[0, 0, 66.6, 100], [66.6, 0, 33.4, 100]] },
  { name: "2 × 2", windows: [[0, 0, 50, 50], [50, 0, 50, 50], [0, 50, 50, 50], [50, 50, 50, 50]] },
];

const WORKSPACES = [
  { wall: "linear-gradient(145deg,#071f78,#2563EB)", icons: ["#fff", "#38BDF8", "#93C5FD"] },
  { wall: "linear-gradient(145deg,#1E1B4B,#6366F1)", icons: ["#E0E7FF", "#38BDF8", "#fff", "#818CF8"] },
  { wall: "linear-gradient(145deg,#064E3B,#0F9F6E)", icons: ["#6EE7B7", "#34D399"] },
  { wall: "linear-gradient(145deg,#1E293B,#0E7490)", icons: ["#38BDF8", "#fff", "#BAE6FD"] },
];

export function HomePro({ copy }: { copy: HomeCopy }) {
  const text = copy.pro;
  const [layout, setLayout] = useState(0);
  const [workspace, setWorkspace] = useState(0);
  const { windows } = LAYOUTS[layout];

  return (
    <section id="pro" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-2xl">
        <span className="section-eyebrow inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Wizzly Pro
        </span>
        <h2 className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
          {text.title}
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--text-secondary)]">
          {text.intro}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Window Tiling */}
        <article className="surface-card flex flex-col rounded-3xl p-6 lg:col-span-5">
          <div
            aria-hidden="true"
            className="relative h-44 overflow-hidden rounded-2xl border-4 border-[#0E172E] bg-gradient-to-br from-[#0EA5E9] via-[#2563EB] to-[#1E3A8A]"
          >
            {[0, 1, 2, 3].map((i) => {
              const [left, top, width, height] = windows[i % windows.length];
              return (
                <div
                  key={i}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                    opacity: i < windows.length ? 1 : 0,
                  }}
                  className="absolute p-1 transition-all duration-500 ease-out"
                >
                  <div className="h-full w-full overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="h-3.5 bg-slate-200" />
                  </div>
                </div>
              );
            })}
          </div>
          <Choices
            label={text.layoutLabel}
            className="mt-3.5 flex gap-1 rounded-full bg-[var(--bg-elevated)] p-1"
            buttonClassName="flex-1 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition"
            activeClassName="bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
            inactiveClassName="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            options={LAYOUTS.map((item) => item.name)}
            value={layout}
            onChange={setLayout}
          />
          <h3 className="mt-5 text-[19px] font-bold text-[var(--text-primary)]">{text.tiling[0]}</h3>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
            {text.tiling[1]}
          </p>
        </article>

        {/* Workspaces */}
        <article className="surface-card flex flex-col rounded-3xl p-6 lg:col-span-4">
          <div
            aria-hidden="true"
            style={{ background: WORKSPACES[workspace].wall }}
            className="relative flex h-44 items-end justify-center overflow-hidden rounded-2xl pb-4 transition-colors duration-300"
          >
            <div className="absolute left-1/2 top-0 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-black" />
            <div className="flex gap-2 rounded-2xl border border-white/25 bg-white/20 p-2 backdrop-blur-md">
              {WORKSPACES[workspace].icons.map((color) => (
                <span
                  key={color}
                  style={{ backgroundColor: color }}
                  className="h-7 w-7 rounded-lg shadow-sm"
                />
              ))}
            </div>
          </div>
          <Choices
            label={text.modesLabel}
            className="mt-3.5 flex gap-1 overflow-x-auto rounded-full bg-[var(--bg-elevated)] p-1"
            buttonClassName="flex-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold transition"
            activeClassName="bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
            inactiveClassName="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            options={text.modes}
            value={workspace}
            onChange={setWorkspace}
          />
          <h3 className="mt-5 text-[19px] font-bold text-[var(--text-primary)]">
            {text.workspaces[0]}
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
            {text.workspaces[1]}
          </p>
        </article>

        {/* File Converter */}
        <article className="surface-card flex flex-col rounded-3xl p-6 lg:col-span-3">
          <div
            aria-hidden="true"
            className="flex h-44 items-center justify-center gap-3 rounded-2xl bg-[var(--bg-subtle)]"
          >
            <b className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-5 text-[15px] font-bold text-[var(--text-primary)] shadow-sm">
              JPG
            </b>
            <ArrowRight className="h-5 w-5 text-[#2563EB] dark:text-[#38BDF8]" />
            <b className="rounded-xl bg-[#2563EB] px-3.5 py-5 text-[15px] font-bold text-white shadow-md">
              PDF
            </b>
          </div>
          <h3 className="mt-5 text-[19px] font-bold text-[var(--text-primary)]">
            {text.convert[0]}
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
            {text.convert[1]}
          </p>
        </article>
      </div>

      {/* 3 extra Pro highlights */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {text.more.map(([title, detail]) => (
          <div key={title} className="tonal-tile rounded-2xl p-5">
            <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
              {detail}
            </p>
          </div>
        ))}
      </div>

      {/* 7-Day Free Trial Callout */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 rounded-3xl bg-gradient-to-br from-[#0B1528] via-[#1D4ED8] to-[#0EA5E9] p-7 text-white shadow-[0_24px_60px_-24px_rgba(37,99,235,0.5)] sm:p-10 lg:grid-cols-2">
        <div>
          <h3 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-[-0.03em]">
            {text.trial[0]}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">{text.trial[1]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#download"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-[14px] font-semibold text-[#0B1528] shadow-sm transition hover:bg-sky-50"
            >
              {text.tryIt}
            </a>
            <SmartLink
              href="/pro/"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              {text.price}
            </SmartLink>
          </div>
        </div>

        <ol className="divide-y divide-white/15">
          {text.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-4 py-3.5 text-[14.5px] font-medium">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-[13px] font-bold">
                {i + 1}
              </span>
              <span>{fill(step, { version: WIZZLY_META.version })}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
