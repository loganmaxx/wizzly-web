"use client";

import React from "react";
import { ArrowRight, BookOpen, Bug, Check, Copy, ShieldCheck } from "lucide-react";
import { GOOGLE_CALENDAR_FAQ } from "@/data/googleCalendarData";
import { WIZZLY_META } from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import {
  ACTION_PILL,
  BUTTON,
  Fold,
  SECTION,
  SmartLink,
  SUBTITLE,
  TITLE,
} from "@/components/home/HomeParts";
import { useDownloadTotal } from "@/lib/downloadStats";
import { tr, type Lang } from "@/lib/i18n";
import { useCopied } from "@/lib/useCopied";

/** "9.0 MB" formatted for the visitor's locale. */
function installerSize(locale: string): string {
  const [value, unit] = WIZZLY_META.installerSize.split(" ");
  return `${Number(value).toLocaleString(locale, { minimumFractionDigits: 1 })} ${unit}`;
}

export function HomeQuestions({ copy, lang }: { copy: HomeCopy; lang: Lang }) {
  const text = copy.download;
  const faq = [
    ...text.faq,
    ...GOOGLE_CALENDAR_FAQ.map((item): [string, string] => [tr(item.q, lang), tr(item.a, lang)]),
  ];

  return (
    <section className="border-t border-[var(--band-border)] bg-[var(--bg-canvas)] py-16 md:py-24">
      <div className={`${SECTION} flex flex-col gap-14 md:gap-16`}>
        <div id="requirements" data-rise="0" className="mx-auto w-full max-w-[880px]">
          <h2 className={`${SUBTITLE} mb-5`}>{copy.requirements.title}</h2>
          <dl className="overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] divide-y divide-[var(--band-border)]">
            {copy.requirements.items.map(([name, value]) => (
              <div
                key={name}
                className="flex flex-col gap-1 px-5 py-4 text-[15.5px] leading-6 sm:flex-row sm:items-start sm:gap-5"
              >
                <dt className="shrink-0 font-medium text-[var(--text-secondary)] sm:w-[170px]">{name}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="faq" data-rise="100" className="mx-auto w-full max-w-[880px]">
          <h2 className={`${SUBTITLE} mb-5`}>{text.faqTitle}</h2>
          <div className="overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] px-5">
            {faq.map(([question, answer]) => (
              <Fold key={question} title={question} name="faq">
                {answer}
              </Fold>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <SmartLink href="/tutorial/" className={ACTION_PILL}>
              <BookOpen className="h-4 w-4 shrink-0 text-[var(--brand-cyan)]" strokeWidth={2.2} aria-hidden="true" />
              <span>{text.guide}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            </SmartLink>
            <SmartLink href="/bug-report/" className={ACTION_PILL}>
              <Bug className="h-4 w-4 shrink-0 text-[var(--brand-cyan)]" strokeWidth={2.2} aria-hidden="true" />
              <span>{copy.nav.bug}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pixel pets rendered from `/images/app/pets.webp`. */
const petCell = (index: number) => `${(index / 12) * 100}% 0`;

function CornerPet({
  pose,
  other,
  height,
  delay = 0,
  className = "",
}: {
  pose: number;
  other: number;
  height: number;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      className={`${pose === 1 ? "egg" : "pet"} ${className}`}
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

export function HomeDownload({
  copy,
  locale,
  onDownload,
}: {
  copy: HomeCopy;
  locale: string;
  onDownload: () => void;
}) {
  const text = copy.download;
  const sha = text.shaCard;
  const psCommand = 'Get-FileHash "$env:USERPROFILE\\Downloads\\Wizzly*.exe" -Algorithm SHA256';
  const checksum = useCopied(WIZZLY_META.sha256);
  const cmdCopy = useCopied(psCommand);
  const total = useDownloadTotal();

  return (
    <section id="download" className="scroll-mt-24 bg-[var(--band-clean)] pb-20 pt-8 md:pb-24 md:pt-10">
      <div className={SECTION}>
        <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[28px] bg-[#ffd24a] px-6 pb-24 pt-10 text-center text-[#10204a] md:px-36 md:py-14 lg:px-48">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-4 flex items-end gap-1 md:bottom-3 md:left-7 lg:left-10"
          >
            <CornerPet pose={1} other={2} height={54} delay={0} className="hidden lg:block" />
            <CornerPet pose={4} other={3} height={84} delay={0.25} className="block md:hidden" />
            <CornerPet pose={4} other={3} height={100} delay={0.25} className="hidden md:block" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-4 flex items-end gap-1 md:bottom-3 md:right-7 lg:right-10"
          >
            <CornerPet pose={8} other={7} height={80} delay={0.5} className="hidden lg:block" />
            <CornerPet pose={9} other={10} height={82} delay={0.75} className="hidden xl:block" />
            <CornerPet pose={12} other={11} height={74} delay={1} className="block md:hidden" />
            <CornerPet pose={12} other={11} height={88} delay={1} className="hidden md:block" />
          </div>

          <h2 data-rise="150" className={`${TITLE} relative z-10`}>
            {text.title}
          </h2>
          <div className="relative z-10 flex w-full max-w-[520px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <SmartLink
              href={WIZZLY_META.msStoreUrl}
              className={`${BUTTON} px-5 sm:px-7 bg-[#10204a] text-white shadow-[0_10px_24px_rgba(16,32,74,0.22)] hover:bg-[#19306b]`}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
                <rect x="1.5" y="1.5" width="7.5" height="7.5" rx="1.2" fill="#f25022" />
                <rect x="11" y="1.5" width="7.5" height="7.5" rx="1.2" fill="#7fba00" />
                <rect x="1.5" y="11" width="7.5" height="7.5" rx="1.2" fill="#00a4ef" />
                <rect x="11" y="11" width="7.5" height="7.5" rx="1.2" fill="#ffb900" />
              </svg>
              <span className="whitespace-nowrap">{text.storeCta}</span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#ffd24a] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.04em] text-[#10204a]">
                {copy.hero.storeRecommended}
              </span>
            </SmartLink>
            <SmartLink
              href={WIZZLY_META.downloadUrl}
              onClick={onDownload}
              className={`${BUTTON} bg-white text-[#10204a] shadow-[0_8px_22px_rgba(16,32,74,0.1)] hover:bg-white/90`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
              <span>{text.webCta}</span>
            </SmartLink>
          </div>
          <p className="relative z-10 max-w-[520px] text-[15.5px] font-semibold leading-6 text-[#10204a]/80">
            {text.intro}
          </p>
        </div>

        {/* Kartu Strip Rapi + Panduan Cek SHA-256 */}
        <div className="mt-6 overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)]">
          <div className="grid grid-cols-3 text-center text-[13px] sm:text-[14px]">
            <div className="px-3 py-4">
              <span className="block text-[11.5px] font-medium text-[var(--text-secondary)]">
                {sha.versionLabel}
              </span>
              <strong className="font-extrabold">v{WIZZLY_META.version} · 64-bit</strong>
            </div>
            <div className="border-l border-[var(--band-border)] px-3 py-4">
              <span className="block text-[11.5px] font-medium text-[var(--text-secondary)]">
                {sha.sizeLabel}
              </span>
              <strong className="font-extrabold">{installerSize(locale)}</strong>
            </div>
            <div className="border-l border-[var(--band-border)] px-3 py-4">
              <span className="block text-[11.5px] font-medium text-[var(--text-secondary)]">
                {sha.downloadsLabel}
              </span>
              <strong className="font-extrabold tabular-nums">
                {fill(sha.downloadsValue, { count: total.toLocaleString(locale) })}
              </strong>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[var(--band-border)] px-4 py-3.5 text-[13px] sm:flex-row sm:items-center sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#1557e6] dark:text-[#ffd24a]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span className="shrink-0 font-bold">{text.checksum}</span>
              <code className="min-w-0 truncate rounded-lg bg-[var(--tint-soft)] px-2.5 py-1 font-mono text-[12px] text-[var(--text-secondary)]">
                {WIZZLY_META.sha256}
              </code>
            </div>
            <button
              type="button"
              onClick={checksum.copy}
              className="tap inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--tint-soft)] px-4 text-[13px] font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--tint)]"
            >
              {checksum.copied ? (
                <Check className="h-3.5 w-3.5 text-[var(--status-success)]" strokeWidth={2.6} aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[var(--brand-cyan)]" strokeWidth={2.3} aria-hidden="true" />
              )}
              <span>{checksum.copied ? text.copied : text.copy}</span>
            </button>
          </div>

          <details className="group border-t border-[var(--band-border)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[13.5px] font-bold sm:px-5 [&::-webkit-details-marker]:hidden">
              <span>{sha.guideTitle}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-open:rotate-180"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div className="space-y-3 px-4 pb-5 pt-1 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] sm:px-5">
              <p>{sha.guideIntro}</p>
              <ol className="list-decimal space-y-2.5 pl-5">
                <li>{sha.step1}</li>
                <li>
                  {sha.step2}
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--band-border)] bg-[var(--tint-soft)] px-3 py-2 text-[var(--text-primary)]">
                    <code className="overflow-x-auto whitespace-nowrap font-mono text-[11.5px] sm:text-[12px]">
                      {psCommand}
                    </code>
                    <button
                      type="button"
                      onClick={cmdCopy.copy}
                      className="tap inline-flex min-h-7 shrink-0 items-center gap-1 rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-2.5 text-[11.5px] font-bold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      {cmdCopy.copied ? text.copied : sha.copyCmd}
                    </button>
                  </div>
                </li>
                <li>{sha.step3}</li>
              </ol>
              <p className="text-[12.5px]">
                {sha.cmdAlt}{" "}
                <code className="rounded bg-[var(--tint-soft)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--text-primary)]">
                  {'certutil -hashfile "%USERPROFILE%\\Downloads\\Wizzly.exe" SHA256'}
                </code>
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
