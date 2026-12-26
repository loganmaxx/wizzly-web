"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Search } from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Dock, SmartLink } from "@/components/home/HomeParts";

/** Same order as copy.preview.pages. */
const SEARCH_LINKS = [
  "#download",
  "#pro",
  "#whats-new",
  "/pro/activate/",
  "#features",
  "#donate",
  "/bug-report/",
];

const ISLAND_WIDTHS = [420, 300, 420, 430];

/** Works out simple sums like 125000*3. Returns null when the text is not a sum. */
function calculate(input: string): number | null {
  const text = input
    .replace(/\s/g, "")
    .replace(/[x×]/g, "*")
    .replace(/[:÷]/g, "/")
    .replace(/,/g, ".");
  if (!/^-?\d+(\.\d+)?([+\-*/]-?\d+(\.\d+)?)+$/.test(text)) return null;
  const [first, ...rest] = text.replace(/(\d)([+\-*/])/g, "$1 $2 ").split(" ");
  const sums = [Number(first)];
  for (let i = 0; i < rest.length; i += 2) {
    const value = Number(rest[i + 1]);
    if (rest[i] === "*") sums.push(sums.pop()! * value);
    else if (rest[i] === "/") sums.push(sums.pop()! / value);
    else sums.push(rest[i] === "-" ? -value : value);
  }
  const total = sums.reduce((a, b) => a + b, 0);
  return Number.isFinite(total) ? total : null;
}

/** The current time, or null while hydrating. */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function clockText(date: Date, locale: string, timeZone?: string): string {
  return date.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });
}

function MonthCalendar({ now, locale }: { now: Date; locale: string }) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
  return (
    <div className="grid grid-cols-7 gap-y-0.5 text-center text-[11px] tabular-nums">
      {Array.from({ length: 7 }, (_, i) => (
        <i key={`day${i}`} className="not-italic text-sky-200/70">
          {weekday.format(new Date(2024, 0, 1 + i))}
        </i>
      ))}
      {Array.from({ length: blanks }, (_, i) => (
        <span key={`blank${i}`} />
      ))}
      {Array.from({ length: days }, (_, i) =>
        i + 1 === now.getDate() ? (
          <b key={i} className="rounded-md bg-white font-semibold text-[#0B1528]">
            {i + 1}
          </b>
        ) : (
          <span key={i} className="text-white/85">
            {i + 1}
          </span>
        ),
      )}
    </div>
  );
}

function IslandContent({ tab, copy }: { tab: number; copy: HomeCopy["preview"] }) {
  if (tab === 1) {
    return (
      <div className="text-center">
        <p className="text-[12px] font-medium text-sky-200/80">{copy.focus}</p>
        <div className="mt-1 font-display text-[44px] font-bold leading-none tracking-[-0.04em] tabular-nums text-white">
          18:42
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-1/4 rounded-full bg-[#38BDF8]" />
        </div>
      </div>
    );
  }
  if (tab === 2) {
    return (
      <div className="flex items-center gap-3.5 text-left">
        <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#2563EB] to-[#6366F1]" />
        <div className="min-w-0">
          <b className="block truncate text-[14.5px] font-semibold text-white">{copy.sender}</b>
          <p className="mt-0.5 text-[13px] leading-snug text-slate-300">{copy.message}</p>
        </div>
      </div>
    );
  }
  if (tab === 3) {
    return (
      <div className="text-left">
        <b className="mb-2.5 block text-[13.5px] font-semibold text-white">{copy.shelf}</b>
        <div className="grid grid-cols-3 gap-2">
          {copy.files.map((file) => (
            <div
              key={file}
              className="truncate rounded-xl border border-white/10 bg-white/10 px-2 py-4 text-center text-[11.5px] font-medium text-white/90"
            >
              {file}
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="text-left">
      <div className="flex items-center gap-3.5">
        <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#2563EB] to-[#0B1528] shadow-inner" />
        <div className="min-w-0 flex-1">
          <b className="block truncate text-[15px] font-semibold text-white">Midnight Obsidian</b>
          <p className="text-[12.5px] text-slate-400">Chillwave Sessions</p>
        </div>
        <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
          <span className="animate-eq-1 h-full w-[2.5px] rounded-full bg-[#38BDF8]" />
          <span className="animate-eq-2 h-full w-[2.5px] rounded-full bg-[#60A5FA]" />
          <span className="animate-eq-3 h-full w-[2.5px] rounded-full bg-[#38BDF8]" />
          <span className="animate-eq-4 h-full w-[2.5px] rounded-full bg-[#818CF8]" />
        </div>
      </div>
      <p className="mt-3.5 text-[16px] font-medium leading-snug text-slate-500 sm:text-[17px]">
        <em className="not-italic text-white">{copy.lyric[0]}</em> {copy.lyric[1]}
      </p>
    </div>
  );
}

function SpotlightBox({
  copy,
  locale,
  onClose,
}: {
  copy: HomeCopy["preview"];
  locale: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const input = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => input.current?.focus({ preventScroll: true }), []);

  const word = query.trim().toLowerCase();
  const total = calculate(word);
  const hits = copy.pages
    .map(([title, note, extra], i) => ({
      title,
      note: fill(note, { version: WIZZLY_META.version }),
      href: SEARCH_LINKS[i],
      text: `${title} ${extra}`.toLowerCase(),
    }))
    .filter((page) => page.text.includes(word))
    .slice(0, 3);

  const openFirst = () => {
    if (total !== null || !hits[0]) return;
    const { href } = hits[0];
    if (href.startsWith("#")) window.location.hash = href;
    else router.push(href);
  };

  return (
    <div className="absolute left-1/2 top-[38%] z-20 w-[min(520px,92%)] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/20 bg-[#0A142B]/95 text-white shadow-[0_32px_70px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
      <label className="flex items-center gap-3 px-4 sm:px-5">
        <Search className="h-5 w-5 shrink-0 text-[#38BDF8]" />
        <input
          ref={input}
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder={copy.search}
          aria-label={copy.searchLabel}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") openFirst();
            if (event.key === "Escape") onClose();
          }}
          className="h-14 flex-1 bg-transparent text-[16px] font-medium text-white placeholder:text-slate-400 focus:outline-none sm:text-[18px]"
        />
      </label>
      <div className="border-t border-white/10 p-2" aria-live="polite">
        {total !== null ? (
          <p className="flex items-center justify-between gap-4 rounded-xl bg-white/10 px-4 py-3 text-[15px] font-semibold">
            <span>{total.toLocaleString(locale, { maximumFractionDigits: 6 })}</span>
            <span className="text-[12.5px] font-normal text-sky-200">{copy.result}</span>
          </p>
        ) : hits.length > 0 ? (
          hits.map((page, i) => (
            <SmartLink
              key={page.href}
              href={page.href}
              className={`flex flex-col justify-between gap-0.5 rounded-xl px-4 py-2.5 text-left transition sm:flex-row sm:items-center sm:gap-4 ${
                i === 0 ? "bg-white/12 hover:bg-white/18" : "hover:bg-white/10"
              }`}
            >
              <span className="text-[14px] font-semibold text-white">{page.title}</span>
              <span className="text-[12.5px] text-slate-300">{page.note}</span>
            </SmartLink>
          ))
        ) : (
          <p className="flex flex-col justify-between gap-0.5 px-4 py-3 text-left sm:flex-row sm:items-center">
            <span className="text-[14px] font-medium text-white">{copy.empty}</span>
            <span className="text-[12.5px] text-slate-400">{copy.emptyHint}</span>
          </p>
        )}
      </div>
    </div>
  );
}

/** Interactive desktop preview where visitors try the Notch, Spotlight, Genie effect, and widgets. */
export function HomePreview({ copy, locale }: { copy: HomeCopy; locale: string }) {
  const text = copy.preview;
  const now = useNow();
  const [tab, setTab] = useState(0);
  const [windowOpen, setWindowOpen] = useState(true);
  const [searching, setSearching] = useState(false);
  const [widgets, setWidgets] = useState(true);
  const [done, setDone] = useState([true, false, false]);
  const tabs = useRef<HTMLDivElement | null>(null);

  const moveTab = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = (tab + step + text.tabs.length) % text.tabs.length;
    setTab(next);
    (tabs.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  const toggleSearch = (open: boolean) => {
    setSearching(open);
    setWindowOpen(!open);
  };

  return (
    <section id="preview" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">Interactive Preview</span>
        <h2 className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
          {text.title}
        </h2>
        <p className="mt-3 text-[16px] text-[var(--text-secondary)]">{text.tabs[tab][1]}</p>
      </div>

      {/* Mode tabs */}
      <div className="mt-7 flex justify-center">
        <div
          ref={tabs}
          role="tablist"
          aria-label={text.tabsLabel}
          onKeyDown={moveTab}
          className="inline-grid grid-cols-2 gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1 sm:inline-flex sm:rounded-full"
        >
          {text.tabs.map(([label], i) => {
            const active = i === tab;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="home-island"
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(i)}
                className={`rounded-xl px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap transition sm:rounded-full ${
                  active
                    ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulated Desktop Frame */}
      <div className="surface-card mt-8 overflow-hidden rounded-[28px] p-2 sm:p-2.5">
        <div className="relative h-[540px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#071327] via-[#0B294E] to-[#0E7490] text-white sm:h-[580px]">
          {/* Ambient radial highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl"
          />

          {/* Left top: Clock widget */}
          <div
            inert={!widgets}
            className={`absolute left-6 top-6 hidden transition-all duration-300 lg:block ${
              widgets ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <strong className="block font-display text-[64px] font-semibold leading-none tracking-[-0.05em] tabular-nums">
              {now ? clockText(now, locale) : "09:41"}
            </strong>
            <p className="mt-1.5 text-[13px] text-sky-100/80">
              {now?.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })}
            </p>
          </div>

          {/* Right top: Calendar widget */}
          {now && (
            <div
              inert={!widgets}
              className={`absolute right-6 top-6 hidden w-[212px] rounded-2xl border border-white/15 bg-[#041428]/55 p-4 backdrop-blur-md transition-all duration-300 lg:block ${
                widgets
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <h3 className="mb-2 text-[12px] font-semibold capitalize text-sky-200">
                {now.toLocaleDateString(locale, { month: "long", year: "numeric" })}
              </h3>
              <MonthCalendar now={now} locale={locale} />
            </div>
          )}

          {/* Left bottom: Now Playing widget */}
          <div
            inert={!widgets}
            className={`absolute bottom-6 left-6 hidden w-[224px] rounded-2xl border border-white/15 bg-[#041428]/55 p-4 backdrop-blur-md transition-all duration-300 lg:block ${
              widgets ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <h3 className="mb-2.5 text-[12px] font-semibold text-sky-200">{text.playing}</h3>
            <div className="flex items-center gap-3">
              <div
                className="animate-spin-slow h-12 w-12 shrink-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, #38BDF8 0 18%, #071327 19% 34%, #1E3A8A 35% 38%, #071327 39% 56%, #1E3A8A 57% 60%, #071327 61%)",
                }}
              />
              <div className="min-w-0">
                <b className="block truncate text-[13px] font-semibold">Midnight Obsidian</b>
                <p className="truncate text-[11.5px] text-sky-100/70">Chillwave Sessions</p>
              </div>
            </div>
          </div>

          {/* Right bottom: Checklist widget */}
          <div
            inert={!widgets}
            className={`absolute bottom-6 right-6 hidden w-[224px] rounded-2xl border border-white/15 bg-[#041428]/55 p-4 backdrop-blur-md transition-all duration-300 lg:block ${
              widgets ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <h3 className="mb-2 text-[12px] font-semibold text-sky-200">{text.notes}</h3>
            <div className="space-y-1.5">
              {text.noteItems.map((item, i) => {
                const checked = done[i];
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => setDone(done.map((value, j) => (i === j ? !value : value)))}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-1 py-1 text-left text-[12.5px] transition ${
                      checked ? "text-white/55 line-through" : "text-white/90 hover:bg-white/5"
                    }`}
                  >
                    <span
                      className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition ${
                        checked
                          ? "border-[#38BDF8] bg-[#38BDF8] text-[#071327]"
                          : "border-white/50 bg-transparent"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span className="truncate">{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Island Notch (responsive width — no narrow tablet cap) */}
          <div
            id="home-island"
            role="tabpanel"
            aria-live="polite"
            style={{ width: `min(${ISLAND_WIDTHS[tab]}px, calc(100% - 2rem))` }}
            className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-b-[28px] bg-[#040812] px-5 py-5 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/10 transition-[width] duration-300 ease-out sm:px-6"
          >
            <IslandContent tab={tab} copy={text} />
          </div>

          {/* Minimizable Window (Genie effect feel) */}
          <div
            inert={!windowOpen}
            className={`absolute left-1/2 top-[39%] z-10 w-[min(420px,88%)] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#0E172E]/92 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-500 ease-in-out ${
              windowOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-[58%] scale-[0.12] opacity-0"
            }`}
          >
            <header className="flex items-center justify-between border-b border-white/10 bg-white/6 px-4 py-2.5">
              <span className="text-[13px] font-semibold text-white">{text.window}</span>
              <button
                type="button"
                onClick={() => setWindowOpen(false)}
                className="rounded-lg bg-white/15 px-3 py-1 text-[12px] font-semibold text-white transition hover:bg-white/25"
              >
                {text.minimize}
              </button>
            </header>
            <p className="px-5 py-6 text-left text-[14px] leading-relaxed text-slate-300">
              {text.windowText}
            </p>
          </div>

          {searching && (
            <SpotlightBox copy={text} locale={locale} onClose={() => toggleSearch(false)} />
          )}

          {/* Bottom Interactive Dock */}
          <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2">
            <Dock
              items={[
                {
                  label: "Spotlight",
                  icon: "search",
                  color: "#2563EB",
                  onClick: () => toggleSearch(!searching),
                },
                {
                  label: text.window,
                  icon: "note",
                  color: "#1E293B",
                  onClick: () => {
                    setSearching(false);
                    setWindowOpen(!windowOpen);
                  },
                },
                {
                  label: text.widgets,
                  icon: "widgets",
                  color: "#0EA5E9",
                  className: "hidden lg:flex",
                  onClick: () => setWidgets(!widgets),
                },
              ]}
            />
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-[13.5px] text-[var(--text-muted)]">
        {text.hint}
        <span className="hidden lg:inline">{text.hintWidgets}</span>.
      </p>
    </section>
  );
}
