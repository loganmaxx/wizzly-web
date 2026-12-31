"use client";

import React, { useEffect, useRef, useState } from "react";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices, LEAD, SECTION, SUBTITLE, TABS, TITLE } from "@/components/home/HomeParts";
import { prefersReducedMotion, useOnScreen } from "@/components/home/motion";

/**
 * Measured from memory.log (2026-12-29 to 2026-12-30, 121 entries) on an
 * Intel i3-8130U laptop with 8 GB RAM at 1920 × 1080 running Wizzly 1.1.0 Pro
 * with Notch, top bar, and 2–3 desktop widgets open (Calendar, Clock, Habit /
 * AI Monitor). `idle` holds the typical active working set shown in Task
 * Manager (54 MB today's median to 85 MB combined average; can drop to
 * 6–28 MB when lightly idle). `total` is the median commit size (122 MB).
 */
const MEASURED = { idle: [54, 85], total: 122, installed: 8 * 1024 };

/** One full-screen picture is width × height × 4 bytes. `width` here is its share of the 4K one. */
const SCREENS = [
  { name: "Full HD", pixels: [1920, 1080], width: "50%" },
  { name: "2K", pixels: [2560, 1440], width: "66.67%" },
  { name: "4K", pixels: [3840, 2160], width: "100%" },
];

export function HomeRam({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const text = copy.ram;
  const [low, high] = MEASURED.idle;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  const played = useRef(false);
  const picked = useRef(false);
  const [shown, setShown] = useState(high);
  const [screen, setScreen] = useState(0);

  // Counts up and shows each screen size once.
  useEffect(() => {
    if (!visible || played.current || prefersReducedMotion()) return;
    played.current = true;
    const start = performance.now();
    const count = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - start) / 1100);
      setShown(Math.round(low + (high - low) * (1 - (1 - progress) ** 3)));
      if (progress < 1) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
    [1, 2, 0].forEach((next, index) => {
      setTimeout(() => {
        if (!picked.current) setScreen(next);
      }, 1300 + index * 900);
    });
  }, [visible, low, high]);

  const [width, height] = SCREENS[screen].pixels;
  const size = Math.round((width * height * 4) / 1024 ** 2);
  const share = (MEASURED.total / MEASURED.installed) * 100;
  const values = {
    total: MEASURED.total,
    share: share.toLocaleString(locale, { maximumFractionDigits: 1 }),
  };

  return (
    <section id="ram" className="border-y border-[var(--band-border)] bg-[var(--band)] py-16 md:py-26">
      <div className={SECTION}>
        <h2 data-rise="0" className={TITLE}>
          {text.title}
        </h2>
        <p className={`${LEAD} mx-auto mt-4 max-w-[560px]`}>{text.intro}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div
            ref={ref}
            className="min-w-0 rounded-[26px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-7 sm:p-9"
          >
            <p className="font-display whitespace-nowrap text-[clamp(52px,7.5vw,92px)] font-bold leading-[0.95] tracking-[-0.03em] text-[#1557e6] dark:text-[#ffd24a]">
              {low}–{shown} MB
            </p>
            <p className="mt-4 text-[18px] font-bold leading-7">{text.idle}</p>
            <div className="mt-6 h-7 overflow-hidden rounded-xl bg-[var(--track)]" aria-hidden="true">
              <div data-grow="300" className="h-full origin-left rounded-xl bg-[#2563eb]" style={{ width: `${share}%` }} />
            </div>
            <p className="mt-4 text-[15.5px] leading-[1.55] text-[var(--text-secondary)]">{fill(text.total, values)}</p>
          </div>

          <div className="min-w-0 rounded-[26px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-7 sm:p-9">
            <h3 className={SUBTITLE}>{text.screens}</h3>
            <Choices
              label={text.screens}
              {...TABS}
              className="mt-5 flex flex-wrap gap-2"
              options={SCREENS.map((item) => item.name)}
              value={screen}
              onChange={(index) => {
                picked.current = true;
                setScreen(index);
              }}
            />
            <div className="relative mt-6 aspect-video w-full max-w-[360px]" aria-hidden="true">
              {SCREENS.map((item, index) => (
                <div
                  key={item.name}
                  className={`absolute bottom-0 left-0 aspect-video rounded-[14px] border-2 px-3 py-2 text-right text-[14px] font-bold leading-5 transition-colors duration-300 ${
                    index === screen
                      ? "border-[#10204a] bg-[#ffd24a] text-[#10204a]"
                      : "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                  }`}
                  style={{ width: item.width, zIndex: SCREENS.length - index }}
                >
                  {item.name}
                </div>
              ))}
            </div>
            <p className="mt-5 text-[15.5px] leading-[1.55] text-[var(--text-secondary)]">
              <strong className="font-bold text-[var(--text-primary)]">{fill(text.screen, { size })}</strong>{" "}
              {fill(text.screenNote, { screen: SCREENS[screen].name })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
