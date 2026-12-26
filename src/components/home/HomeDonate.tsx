"use client";

import React from "react";
import { ArrowRight, Check, Coffee, Copy } from "lucide-react";
import {
  COFFEE_TIERS,
  WIZZLY_META,
  type CoffeeTier,
  type SupporterWallItem,
} from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices, SmartLink } from "@/components/home/HomeParts";
import { tr, type Lang } from "@/lib/i18n";
import type { WizzlyMilestoneData } from "@/lib/supabase";
import { useCopied } from "@/lib/useCopied";

export function HomeDonate({
  copy,
  lang,
  tier,
  onSelectTier,
  onOpenQris,
  onOpenProof,
  milestone,
  supporters,
}: {
  copy: HomeCopy;
  lang: Lang;
  tier: CoffeeTier;
  onSelectTier: (tier: CoffeeTier) => void;
  onOpenQris: () => void;
  onOpenProof: () => void;
  milestone: WizzlyMilestoneData;
  supporters: SupporterWallItem[];
}) {
  const text = copy.donate;
  const binance = useCopied(WIZZLY_META.donation.binancePayId);
  const isIndonesian = lang === "id";
  const names = [...new Set(supporters.map((item) => item.name.trim()))]
    .filter((name) => name && !/^(anonym|anonim|anomin)|\*/i.test(name))
    .slice(0, 3);
  const note = milestone.note && tr(milestone.note, lang);

  const qris = (
    <button
      key="qris"
      type="button"
      onClick={onOpenQris}
      className={
        isIndonesian
          ? "donate-cta-btn flex h-12 w-full items-center justify-between gap-3 rounded-xl px-5 text-[14.5px] font-bold transition active:scale-[0.99]"
          : "flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-[14.5px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
      }
    >
      <span>QRIS</span>
      <span className="text-[13.5px] font-medium opacity-85">{tier.idrText}</span>
    </button>
  );

  return (
    <section id="donate" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="donate-spotlight grid grid-cols-1 items-center gap-8 rounded-[28px] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B441]/15 px-3 py-1 text-[12px] font-semibold text-[#9B620E] dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]">
            <Coffee className="h-3.5 w-3.5" />
            Support Indie Development
          </span>
          <h2 className="mt-4 text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            {text.title}
          </h2>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
            {text.intro}
          </p>

          <Choices
            label={text.amounts}
            className="mt-6 grid grid-cols-3 gap-2.5"
            buttonClassName="rounded-2xl border p-3.5 text-left transition sm:p-4"
            activeClassName="border-[#F5B441] bg-[#F5B441]/15 text-[var(--text-primary)] shadow-sm dark:border-[#FBBF24] dark:bg-[#FBBF24]/15"
            inactiveClassName="border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            options={COFFEE_TIERS.map((item) => (
              <span key={item.id} className="block">
                <b className="block text-[14px] font-bold text-[var(--text-primary)]">
                  {tr(item.label, lang)}
                </b>
                <span className="mt-0.5 block text-[13px] text-[var(--text-secondary)]">
                  {isIndonesian ? item.idrText : item.usdText}
                </span>
              </span>
            ))}
            value={COFFEE_TIERS.indexOf(tier)}
            onChange={(index) => onSelectTier(COFFEE_TIERS[index])}
          />
        </div>

        <div className="space-y-2.5 lg:col-span-5">
          {isIndonesian && qris}
          <SmartLink
            href={WIZZLY_META.donation.paypalUrl}
            className={
              !isIndonesian
                ? "donate-cta-btn flex h-12 w-full items-center justify-between gap-3 rounded-xl px-5 text-[14.5px] font-bold transition active:scale-[0.99]"
                : "flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-[14.5px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
            }
          >
            <span>PayPal</span>
            <span className="text-[13.5px] font-medium opacity-85">{tier.usdText}</span>
          </SmartLink>

          <button
            type="button"
            onClick={binance.copy}
            className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-[14.5px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span>Binance Pay</span>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)]">
              {binance.copied ? (
                <Check className="h-3.5 w-3.5 text-[#0F9F6E]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {binance.copied ? text.copied : text.copyId}
            </span>
          </button>

          {!isIndonesian && qris}

          <button
            type="button"
            onClick={onOpenProof}
            className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 text-[14.5px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span>{text.proof}</span>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-[13.5px] text-[var(--text-secondary)]">
        {names.length > 0 ? fill(text.thanks, { names: names.join(", ") }) : text.thanksAll}
        {note && ` ${note}`}
      </p>
    </section>
  );
}
