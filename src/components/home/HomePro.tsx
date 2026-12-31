"use client";

import React from "react";
import { ArrowRight, Check, KeyRound, Minus } from "lucide-react";
import type { HomeCopy } from "@/components/home/homeCopy";
import { ACTION_PILL, BUTTON, LEAD, SECTION, SmartLink, TITLE } from "@/components/home/HomeParts";
import type { Lang } from "@/lib/i18n";
import { useProPrice } from "@/lib/proPrice";

const CELL = "border-t border-[var(--plan-line)] px-2.5 py-4 text-[15px] leading-[1.35] sm:px-7 sm:text-[17px]";
const HEAD = "px-2 py-6 align-bottom sm:px-7";

function Value({ value, copy }: { value: string | boolean; copy: HomeCopy }) {
  if (typeof value === "string") return value;
  const Icon = value ? Check : Minus;
  return (
    <Icon
      {...(value ? { "data-pop": "120" } : {})}
      role="img"
      aria-label={value ? copy.plans.yes : copy.plans.no}
      strokeWidth={3}
      className={`mx-auto h-6 w-6 ${value ? "text-[var(--brand-cyan)]" : "text-[var(--text-muted)]"}`}
    />
  );
}

function Plan({
  name,
  price,
  basePrice,
  promoLabel,
  note,
}: {
  name: string;
  price: string;
  basePrice?: string | null;
  promoLabel?: string | null;
  note: string;
}) {
  return (
    <span className="flex flex-col items-center gap-1">
      <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
        <span className="font-display text-[22px] font-bold leading-7">{name}</span>
        {promoLabel && (
          <span className="rounded-full bg-[#10204a] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#ffd24a]">
            {promoLabel}
          </span>
        )}
      </span>
      {basePrice && (
        <span className="font-display whitespace-nowrap text-[14px] font-semibold leading-4 line-through opacity-65 sm:text-[16px]">
          {basePrice}
        </span>
      )}
      <span className="font-display whitespace-nowrap text-[clamp(21px,3vw,40px)] font-bold leading-[1.05]">{price}</span>
      <span className="text-[14px] font-medium leading-5 opacity-80 sm:text-[15px]">{note}</span>
    </span>
  );
}

export function HomePro({ copy, lang }: { copy: HomeCopy; lang: Lang }) {
  const text = copy.plans;
  const price = useProPrice(lang);

  return (
    <section
      id="pricing"
      className="border-b border-[var(--band-warm-border)] bg-[var(--band-warm)] py-16 md:py-26"
    >
      <div className={`${SECTION} flex flex-col items-center`}>
      <h2 data-rise="0" className={TITLE}>
        {text.title}
      </h2>
      <p className={`${LEAD} mt-4`}>
        {text.intro[0]} <br className="hidden sm:block" />
        {text.intro[1]}
      </p>

      <table
        data-rise="80"
        className="mt-11 w-full max-w-[960px] border-separate border-spacing-0 overflow-clip rounded-[28px] border-2 border-[var(--plan-line)] bg-[var(--bg-surface)]"
      >
        <thead>
          <tr>
            <th scope="col" className={`${HEAD} w-[40%] pl-3 text-left text-[17px] font-semibold text-[var(--text-secondary)]`}>
              {text.feature}
            </th>
            <th scope="col" className={`${HEAD} w-[28%]`}>
              <Plan name="Free" price={price.free} note={text.forever} />
            </th>
            <th scope="col" className={`${HEAD} w-[32%] bg-[#ffd24a] text-[#10204a]`}>
              <Plan
                name="Pro"
                price={price.pro}
                basePrice={price.basePro}
                promoLabel={price.promoLabel}
                note={text.once}
              />
            </th>
          </tr>
        </thead>
        <tbody>
          {text.rows.map(([name, free, pro]) => (
            <tr key={name}>
              <th scope="row" className={`${CELL} text-left font-semibold`}>
                {name}
              </th>
              <td className={`${CELL} text-center`}>
                <Value value={free} copy={copy} />
              </td>
              <td className={`${CELL} bg-[var(--plan)] text-center`}>
                <Value value={pro} copy={copy} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Unified 3-column license guarantee box */}
      <div className="mt-5 grid w-full max-w-[960px] overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] sm:grid-cols-3">
        {text.guarantee.map(([title, desc], idx) => (
          <div
            key={title}
            className={`p-5 text-center ${
              idx > 0 ? "border-t border-[var(--band-border)] sm:border-l sm:border-t-0" : ""
            }`}
          >
            <div className="text-[15px] font-extrabold">{title}</div>
            <p className="mt-1 text-[13.5px] leading-5 text-[var(--text-secondary)]">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <SmartLink
          href="#download"
          className={`${BUTTON} bg-[#10204a] text-white hover:bg-[#19306b] dark:bg-white dark:text-[#09090b] dark:hover:bg-[#e4e4e7]`}
        >
          {copy.hero.cta}
        </SmartLink>
        <SmartLink href="/pro/" className={`${BUTTON} bg-[#ffd24a] text-[#10204a] hover:bg-[#ffc61f]`}>
          {text.buy}
        </SmartLink>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-center text-[16px] leading-6 text-[var(--text-secondary)]">
        <span>{text.keyProblem}</span>
        <SmartLink href="/pro/activate/" className={ACTION_PILL}>
          <KeyRound className="h-4 w-4 shrink-0 text-[var(--brand-cyan)]" strokeWidth={2.2} aria-hidden="true" />
          <span>{text.keyGuide}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.4}
            aria-hidden="true"
          />
        </SmartLink>
      </div>
      </div>
    </section>
  );
}
