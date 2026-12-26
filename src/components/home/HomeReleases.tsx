"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { RELEASE_NOTES_HISTORY } from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices } from "@/components/home/HomeParts";
import { getLanguageMeta, tr, type Lang } from "@/lib/i18n";

const KINDS = ["added", "changed", "fixed"] as const;

export function HomeReleases({ copy, lang }: { copy: HomeCopy; lang: Lang }) {
  const text = copy.releases;
  const [version, setVersion] = useState(0);
  const [kind, setKind] = useState(0);
  const release = RELEASE_NOTES_HISTORY[version];
  const date = new Date(`${release.date}T12:00`).toLocaleDateString(
    getLanguageMeta(lang).localeTag,
    { day: "numeric", month: "long", year: "numeric" },
  );

  return (
    <section
      id="whats-new"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Changelog</span>
          <h2 className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
            {fill(text.title, { version: release.version })}
          </h2>
          <p
            className={`mt-3 text-[15.5px] ${
              release.withdrawn
                ? "font-medium text-rose-600 dark:text-rose-400"
                : "text-[var(--text-secondary)]"
            }`}
          >
            {fill(text.released, { date })} {release.withdrawn ? text.withdrawn : text.hint}
          </p>
        </div>

        {/* Version pills */}
        <Choices
          label={text.versions}
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1"
          buttonClassName="shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-mono text-[13px] font-semibold transition"
          activeClassName="bg-[#2563EB] text-white shadow-sm dark:bg-[#2F7BFF]"
          inactiveClassName="border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          options={RELEASE_NOTES_HISTORY.map((item) => item.version)}
          value={version}
          onChange={(index) => {
            setVersion(index);
            setKind(0);
          }}
        />

        {/* Added / Changed / Fixed tabs */}
        <Choices
          label={text.kinds}
          className="mt-4 inline-flex gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
          buttonClassName="rounded-full px-4 py-1.5 text-[13px] font-semibold transition"
          activeClassName="bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
          inactiveClassName="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          options={KINDS.map((name) => `${text[name]} ${release[name].length}`)}
          value={kind}
          onChange={setKind}
        />

        {/* Release items */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {release[KINDS[kind]].map((item) => (
            <details
              key={`${release.version}-${item.title.en}`}
              className="surface-card group overflow-hidden rounded-2xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[14.5px] font-semibold leading-snug text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]">
                <span>{tr(item.title, lang)}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-4 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {tr(item.detail, lang)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
