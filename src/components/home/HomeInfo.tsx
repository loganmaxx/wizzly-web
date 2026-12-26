"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, Download, ShieldCheck } from "lucide-react";
import { GOOGLE_CALENDAR_FAQ } from "@/data/googleCalendarData";
import { WIZZLY_META } from "@/data/wizzlyData";
import { MicrosoftStoreIcon } from "@/components/SiteChrome";
import { WizzlyIcon } from "@/components/WizzlyBrand";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { installerSize } from "@/components/home/HomeHero";
import { SmartLink, WithStoreLink } from "@/components/home/HomeParts";
import { getLanguageMeta, tr, type Lang } from "@/lib/i18n";
import type { RoadmapItem } from "@/lib/supabase";
import { useCopied } from "@/lib/useCopied";

export function HomeSpecs({
  copy,
  lang,
  roadmap,
}: {
  copy: HomeCopy;
  lang: Lang;
  roadmap?: RoadmapItem[];
}) {
  const text = copy.specs;
  const upcoming = (roadmap ?? []).filter((item) => !item.done);

  return (
    <section
      id="specs"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Requirements &amp; Roadmap</span>
          <h2 className="mt-2.5 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
            {text.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h3 className="text-[18px] font-bold text-[var(--text-primary)]">
              {text.requirements}
            </h3>
            <dl className="mt-4 divide-y divide-[var(--border-hairline)]">
              {text.requirementItems.map(([name, value]) => (
                <div key={name} className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[14px] text-[var(--text-secondary)]">{name}</dt>
                  <dd className="text-[14px] font-semibold text-[var(--text-primary)] sm:text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-[18px] font-bold text-[var(--text-primary)]">
              <ShieldCheck className="h-5 w-5 text-[#0F9F6E] dark:text-[#34D399]" />
              {text.privacy}
            </h3>
            <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
              {text.privacyItems.map(([title, detail]) => (
                <li key={title} className="py-3.5">
                  <b className="block text-[14.5px] font-semibold text-[var(--text-primary)]">
                    {title}
                  </b>
                  <span className="mt-0.5 block text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Done roadmap */}
        <div className="mt-10">
          <h3 className="text-[16px] font-bold text-[var(--text-primary)]">{text.done}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {text.doneItems.map((item) => (
              <li
                key={item}
                className="relative border-t-2 border-[#0F9F6E] pt-4 text-[14px] text-[var(--text-secondary)] dark:border-[#34D399]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-[#0F9F6E] dark:bg-[#34D399]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Upcoming roadmap */}
        {upcoming.length > 0 && (
          <div className="mt-10">
            <h3 className="text-[16px] font-bold text-[var(--text-primary)]">{text.next}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {upcoming.map((item) => (
                <li
                  key={item.title.en}
                  className="relative border-t-2 border-[var(--border-strong)] pt-4 text-[14px] text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-[var(--border-strong)]"
                  />
                  {tr(item.title, lang)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeDownload({
  copy,
  lang,
  onDownload,
}: {
  copy: HomeCopy;
  lang: Lang;
  onDownload: () => void;
}) {
  const text = copy.download;
  const checksum = useCopied(WIZZLY_META.sha256);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const size = installerSize(getLanguageMeta(lang).localeTag);
  const faq = [
    ...text.faq,
    ...GOOGLE_CALENDAR_FAQ.map((item) => [tr(item.q, lang), tr(item.a, lang)]),
  ];

  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      {/* Main Download Card */}
      <div className="surface-card relative overflow-hidden rounded-[28px] px-6 py-12 text-center sm:px-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[480px] -translate-x-1/2 rounded-full bg-[#2563EB]/12 blur-3xl dark:bg-[#38BDF8]/15"
        />
        <div className="relative flex flex-col items-center">
          <WizzlyIcon
            sizeClass="h-20 w-20"
            className="drop-shadow-[0_14px_28px_rgba(37,99,235,0.28)]"
          />
          <h2 className="mt-6 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[var(--text-primary)]">
            {text.title}
          </h2>
          <p className="mt-3 max-w-xl text-[16px] text-[var(--text-secondary)]">{text.intro}</p>

          <SmartLink
            href={WIZZLY_META.downloadUrl}
            onClick={onDownload}
            className="wizzly-btn-primary mt-8 inline-flex h-12 items-center gap-2.5 rounded-xl px-7 text-[15px] font-semibold transition active:scale-[0.98]"
          >
            <Download className="h-4.5 w-4.5" />
            <span>{copy.hero.cta}</span>
          </SmartLink>

          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] text-[var(--text-muted)]">
            <span>{fill(text.meta, { version: WIZZLY_META.version, size })}</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MicrosoftStoreIcon className="h-3.5 w-3.5 shrink-0" />
              <WithStoreLink text={copy.hero.store} href={WIZZLY_META.msStoreUrl} />
            </span>
          </p>

          <details className="mt-6 w-full max-w-lg rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 text-center">
            <summary className="cursor-pointer list-none text-[13px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
              {text.checksum}
            </summary>
            <code className="mt-2 block break-all font-mono text-[12px] text-[var(--text-primary)]">
              {WIZZLY_META.sha256}
            </code>
            <button
              type="button"
              onClick={checksum.copy}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--border-hairline)]"
            >
              {checksum.copied ? <Check className="h-3.5 w-3.5 text-[#0F9F6E]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{checksum.copied ? text.copied : text.copy}</span>
            </button>
          </details>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div id="faq" className="mx-auto mt-16 max-w-3xl">
        <h3 className="text-center text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
          {text.faqTitle}
        </h3>
        <div className="surface-card mt-6 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl">
          {faq.map(([question, answer]) => {
            const isOpen = openFaq === question;
            return (
              <details key={question} open={isOpen} className="group">
                <summary
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenFaq(isOpen ? null : question);
                  }}
                  className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
                >
                  <span>{question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </summary>
                <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                  {answer}
                </p>
              </details>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-[14px] font-medium">
          <SmartLink
            href="/tutorial/"
            className="text-[#2563EB] underline decoration-[#2563EB]/30 underline-offset-4 transition hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:decoration-[#38BDF8]/30"
          >
            {text.guide}
          </SmartLink>
          <SmartLink
            href="/bug-report/"
            className="text-[#2563EB] underline decoration-[#2563EB]/30 underline-offset-4 transition hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:decoration-[#38BDF8]/30"
          >
            {copy.nav.bug}
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
