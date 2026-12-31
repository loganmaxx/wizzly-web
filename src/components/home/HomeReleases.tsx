"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { RELEASE_NOTES_HISTORY } from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices, SECTION, TABS, TITLE } from "@/components/home/HomeParts";
import { tr, type Lang } from "@/lib/i18n";

const KINDS = ["added", "changed", "fixed"] as const;
const FIRST = 4;

export function HomeReleases({ copy, lang, locale }: { copy: HomeCopy; lang: Lang; locale: string }) {
  const text = copy.releases;
  const [version, setVersion] = useState(0);
  const [kind, setKind] = useState(0);
  const [all, setAll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const release = RELEASE_NOTES_HISTORY[version];
  const items = release[KINDS[kind]];
  const formatDate = (iso: string) =>
    new Date(`${iso}T12:00`).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const date = new Date(`${release.date}T12:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [menuOpen]);

  return (
    <section
      id="whats-new"
      className="scroll-mt-24 bg-[var(--band-clean)] pt-12 md:pt-16"
    >
      <div className={SECTION}>
        <div className="rounded-[28px] bg-gradient-to-br from-[#1557e6] to-[#0e42b8] px-6 py-12 text-white dark:border dark:border-white/10 dark:bg-[#111115] dark:bg-none sm:px-10 md:px-14 md:py-16">
          <div className="mx-auto max-w-[820px]">
            <h2 data-rise="0" className={TITLE}>
              {fill(text.title, { version: release.version })}
            </h2>
            <div
              className={`mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center text-[17px] leading-[1.55] ${
                release.withdrawn ? "font-semibold text-[#ffd24a]" : "text-white/85 dark:text-[#a1a1aa]"
              }`}
            >
              <span>
                {fill(text.released, { date })} {release.withdrawn && text.withdrawn}
              </span>

              {/* Custom rounded version dropdown */}
              <div ref={menuRef} className="relative inline-block">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={menuOpen}
                  aria-label={text.versions}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="tap inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/16 px-3.5 py-1 text-[14.5px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 dark:border-white/12 dark:bg-[#1a1a22] dark:hover:bg-[#23232e]"
                >
                  <span className="tabular-nums">{release.version}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 opacity-80 transition-transform duration-150 ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2.6}
                  />
                </button>

                {menuOpen && (
                  <div
                    role="listbox"
                    aria-label={text.versions}
                    className="absolute left-1/2 z-30 mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-[#10204a]/10 bg-white text-left text-[#10204a] shadow-[0_18px_40px_rgba(7,18,52,0.28)] dark:border-white/12 dark:bg-[#16161d] dark:text-[#fafafa] dark:shadow-[0_18px_44px_rgba(0,0,0,0.65)]"
                  >
                    <div className="menu-scroll max-h-64 overflow-y-auto p-1.5">
                    {RELEASE_NOTES_HISTORY.map((item, index) => {
                      const active = index === version;
                      return (
                        <button
                          key={item.version}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setVersion(index);
                            setKind(0);
                            setAll(false);
                            setMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13px] transition-colors ${
                            active
                              ? "bg-[#1557e6]/10 font-bold text-[#1557e6] dark:bg-white/12 dark:text-[#ffd24a]"
                              : "font-medium text-[#10204a]/85 hover:bg-[#ebf3ff] dark:text-[#a1a1aa] dark:hover:bg-white/8 dark:hover:text-white"
                          }`}
                        >
                          <span className="tabular-nums">v{item.version}</span>
                          <span className="flex items-center gap-1.5 text-[11px] font-normal opacity-70">
                            <span>{formatDate(item.date)}</span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0 opacity-100" strokeWidth={2.6} />}
                          </span>
                        </button>
                      );
                    })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Choices
              label={text.kinds}
              className="mt-8 flex flex-wrap justify-center gap-2"
              buttonClassName={TABS.buttonClassName}
              activeClassName="bg-white text-[#10204a] dark:text-[#09090b]"
              inactiveClassName="bg-white/14 text-white hover:bg-white/22 dark:border dark:border-white/10 dark:bg-[#181820] dark:text-[#a1a1aa] dark:hover:text-white"
              options={KINDS.map((name) => text[name])}
              value={kind}
              onChange={(index) => {
                setKind(index);
                setAll(false);
              }}
            />

            <div className="mt-7 overflow-hidden rounded-[22px] border border-white/18 bg-white/10 divide-y divide-white/14 backdrop-blur-sm dark:border-white/9 dark:bg-[#0c0c10] dark:divide-white/9">
              {(all ? items : items.slice(0, FIRST)).map((item) => (
                <details key={`${release.version}-${item.title.en}`} className="group">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16.5px] font-bold leading-6 text-white transition-colors hover:bg-white/6 dark:hover:bg-white/4 [&::-webkit-details-marker]:hidden">
                    <span>{tr(item.title, lang)}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#ffd24a] transition-transform group-open:rotate-180"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="max-w-[44rem] px-5 pb-5 text-[15px] leading-[1.6] text-white/85 dark:text-[#a1a1aa]">
                    {tr(item.detail, lang)}
                  </p>
                </details>
              ))}
            </div>

            {!all && items.length > FIRST && (
              <p className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setAll(true)}
                  className="tap inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-white/14 px-6 text-[15px] font-bold text-white transition-colors hover:bg-white/22 dark:border-white/12 dark:bg-[#181820] dark:hover:bg-[#22222c]"
                >
                  {fill(text.more, { count: items.length })}
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
