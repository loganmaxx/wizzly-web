"use client";

import React, { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Send } from "lucide-react";
import {
  COFFEE_TIERS,
  SUPPORTER_WALL_ITEMS,
  WIZZLY_META,
  type CoffeeTier,
  type DonationChannel,
  type SupporterFeatureStatus,
  type SupporterWallItem,
} from "@/data/wizzlyData";
import { fill, type HomeCopy } from "@/components/home/homeCopy";
import { Choices, SECTION, SmartLink, SUBTITLE } from "@/components/home/HomeParts";
import { tr, type Lang, type LocalizedString } from "@/lib/i18n";
import { PAYPAL_DONATION_ENABLED } from "@/lib/paymentChannels";
import type { WizzlyMilestoneData } from "@/lib/supabase";
import { useCopied } from "@/lib/useCopied";

const AVATAR_TONES = [
  "bg-[#2563eb] text-white",
  "bg-[#ffd24a] text-[#10204a]",
  "bg-[#10b981] text-white",
  "bg-[#64748b] text-white",
] as const;

const CHANNEL_TEXT: Record<DonationChannel, LocalizedString> = {
  qris: { id: "QRIS", en: "QRIS" },
  paypal: { id: "PayPal", en: "PayPal" },
  binance: { id: "Binance Pay", en: "Binance Pay" },
  feedback: {
    id: "Ucapan",
    en: "Note",
    ms: "Catatan",
    tr: "Not",
    "zh-cn": "留言",
    "zh-hant": "留言",
    es: "Nota",
    "pt-br": "Nota",
    uk: "Нотатка",
    pl: "Wiadomość",
    vi: "Lời nhắn",
  },
};

const SCROLL_LABEL: { left: LocalizedString; right: LocalizedString } = {
  left: {
    id: "Geser kiri",
    en: "Scroll left",
    ms: "Tatal kiri",
    tr: "Sola kaydır",
    "zh-cn": "向左滑动",
    "zh-hant": "向左滑動",
    es: "Desplazar a la izquierda",
    "pt-br": "Rolar para a esquerda",
    uk: "Гортати ліворуч",
    pl: "Przewiń w lewo",
    vi: "Cuộn sang trái",
  },
  right: {
    id: "Geser kanan",
    en: "Scroll right",
    ms: "Tatal kanan",
    tr: "Sağa kaydır",
    "zh-cn": "向右滑动",
    "zh-hant": "向右滑動",
    es: "Desplazar a la derecha",
    "pt-br": "Rolar para a direita",
    uk: "Гортати праворуч",
    pl: "Przewiń w prawo",
    vi: "Cuộn sang phải",
  },
};

const STATUS_BADGE: Record<SupporterFeatureStatus, { label: LocalizedString; className: string }> = {
  reviewing: {
    label: {
      id: "Ditinjau",
      en: "Reviewing",
      ms: "Disemak",
      tr: "İnceleniyor",
      "zh-cn": "审核中",
      "zh-hant": "審核中",
      es: "En revisión",
      "pt-br": "Em análise",
      uk: "Розглядається",
      pl: "W weryfikacji",
      vi: "Đang xem xét",
    },
    className: "bg-zinc-500/12 text-zinc-700 dark:bg-white/10 dark:text-zinc-300",
  },
  planned: {
    label: {
      id: "Direncanakan",
      en: "Planned",
      ms: "Dirancang",
      tr: "Planlandı",
      "zh-cn": "已计划",
      "zh-hant": "已計劃",
      es: "Planificado",
      "pt-br": "Planejado",
      uk: "Заплановано",
      pl: "Zaplanowane",
      vi: "Đã lên kế hoạch",
    },
    className: "bg-[#2563eb]/12 text-[#1557e6] dark:bg-[#2563eb]/20 dark:text-[#93c5fd]",
  },
  "in-progress": {
    label: {
      id: "Dikerjakan",
      en: "In Progress",
      ms: "Sedang dibina",
      tr: "Yapılıyor",
      "zh-cn": "开发中",
      "zh-hant": "開發中",
      es: "En progreso",
      "pt-br": "Em andamento",
      uk: "У роботі",
      pl: "W trakcie",
      vi: "Đang làm",
    },
    className: "bg-amber-500/15 text-amber-800 dark:bg-[#ffd24a]/16 dark:text-[#ffd24a]",
  },
  shipped: {
    label: {
      id: "Rilis",
      en: "Shipped",
      ms: "Dikeluarkan",
      tr: "Yayınlandı",
      "zh-cn": "已发布",
      "zh-hant": "已發布",
      es: "Lanzado",
      "pt-br": "Lançado",
      uk: "Випущено",
      pl: "Wydane",
      vi: "Đã phát hành",
    },
    className: "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
};

function supporterInitial(name: string): string {
  const cleaned = name.trim().replace(/^[^a-zA-Z0-9]+/, "");
  return (cleaned[0] ?? "W").toUpperCase();
}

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
  const railRef = useRef<HTMLDivElement>(null);
  const isIndonesian = lang === "id";
  const wallItems = supporters.length > 0 ? supporters : SUPPORTER_WALL_ITEMS;
  const names = [...new Set(wallItems.map((item) => item.name.trim()))]
    .filter((name) => name && !/^(anonym|anonim|anomin)|\*/i.test(name))
    .slice(0, 3);
  const note = milestone.note && tr(milestone.note, lang);

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  const row =
    "flex min-h-12 w-full items-center justify-between gap-4 rounded-2xl px-5 text-left text-[15.5px] font-bold transition-colors";
  const main = `${row} bg-[#2563eb] text-white hover:bg-[#1d4ed8]`;
  const other = `${row} border border-[var(--band-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]`;

  const qris = (
    <button key="qris" type="button" onClick={onOpenQris} className={isIndonesian ? main : other}>
      QRIS
      <span className="font-normal tabular-nums">{tier.idrText}</span>
    </button>
  );

  return (
    <section id="donate" className="bg-[var(--band-clean)] pb-8 pt-16 md:pb-12 md:pt-24">
      <div className={SECTION}>
        <div
          data-rise="0"
          className="overflow-hidden rounded-[28px] border border-[var(--band-border)] bg-[var(--band)] p-6 md:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={SUBTITLE}>{text.title}</h2>
              <p className="mt-4 text-[17px] leading-[1.55] text-[var(--text-secondary)]">{text.intro}</p>
              <p className="mt-4 text-[15.5px] leading-6 text-[var(--text-secondary)]">
                {names.length > 0 ? fill(text.thanks, { names: names.join(", ") }) : text.thanksAll}
                {note && ` ${note}`}
              </p>
            </div>

            <div>
              <Choices
                label={text.amounts}
                className="grid grid-cols-3 gap-2"
                buttonClassName="rounded-2xl border-2 bg-[var(--bg-surface)] p-3 text-left sm:p-4 transition-colors"
                activeClassName="border-[#2563eb] dark:border-[#ffd24a]"
                inactiveClassName="border-[var(--band-border)] hover:border-[var(--border-strong)]"
                options={COFFEE_TIERS.map((item) => (
                  <span key={item.id} className="block">
                    <span className="block text-[14.5px] font-bold leading-5">{tr(item.label, lang)}</span>
                    <span className="mt-1 block text-[13.5px] leading-5 tabular-nums text-[var(--text-secondary)]">
                      {isIndonesian ? item.idrText : item.usdText}
                    </span>
                  </span>
                ))}
                value={COFFEE_TIERS.indexOf(tier)}
                onChange={(index) => onSelectTier(COFFEE_TIERS[index])}
              />
              <div className="mt-3.5 flex flex-col gap-2">
                {isIndonesian && qris}
                {PAYPAL_DONATION_ENABLED && (
                  <SmartLink href={WIZZLY_META.donation.paypalUrl} className={isIndonesian ? other : main}>
                    PayPal
                    <span className="font-normal tabular-nums">{tier.usdText}</span>
                  </SmartLink>
                )}
                {!isIndonesian && !PAYPAL_DONATION_ENABLED && (
                  <button type="button" onClick={binance.copy} className={main}>
                    Binance Pay
                    <span className="font-normal text-white/85">
                      {binance.copied ? text.copied : text.copyId}
                    </span>
                  </button>
                )}
                {!isIndonesian && qris}
                {(isIndonesian || PAYPAL_DONATION_ENABLED) && (
                  <button type="button" onClick={binance.copy} className={other}>
                    Binance Pay
                    <span className="font-normal text-[var(--text-secondary)]">
                      {binance.copied ? text.copied : text.copyId}
                    </span>
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={onOpenProof}
                className="group tap mt-3 flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--tint-soft)] px-5 text-left text-[14.5px] font-semibold text-[var(--text-primary)] transition-colors hover:border-solid hover:bg-[var(--tint)]"
              >
                <span className="flex items-center gap-2.5">
                  <Send className="h-4 w-4 shrink-0 text-[var(--brand-cyan)]" strokeWidth={2.2} aria-hidden="true" />
                  <span>{text.proof}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Supporter Wall */}
          {wallItems.length > 0 && (
            <div className="mt-9 border-t border-[var(--band-border)] pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-display text-[17px] font-bold leading-6">{text.wallTitle}</h3>
                  <span className="text-[13px] font-semibold tabular-nums text-[var(--text-secondary)]">
                    ({wallItems.length})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden text-[12.5px] font-medium text-[var(--text-secondary)] sm:inline">
                    {text.wallHint}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollRail(-1)}
                    aria-label={tr(SCROLL_LABEL.left, lang)}
                    className="tap inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2.3} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail(1)}
                    aria-label={tr(SCROLL_LABEL.right, lang)}
                    className="tap inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.3} />
                  </button>
                </div>
              </div>

              <div
                ref={railRef}
                className="-mx-1 mt-3.5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2"
              >
                {wallItems.map((item, idx) => {
                  const status = item.featureStatus ? STATUS_BADGE[item.featureStatus] : null;
                  const metaParts = [
                    item.amountText?.trim() || tr(item.tierLabel, lang),
                    tr(CHANNEL_TEXT[item.channel], lang),
                  ].filter(Boolean);
                  const noteText = item.featureRequest?.trim() || item.message.trim();

                  return (
                    <article
                      key={item.id}
                      className="flex w-[248px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                              AVATAR_TONES[idx % AVATAR_TONES.length]
                            }`}
                          >
                            {supporterInitial(item.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-bold leading-5">{item.name}</p>
                            <p className="truncate text-[11.5px] leading-4 text-[var(--text-secondary)]">
                              {metaParts.join(" · ")}
                            </p>
                          </div>
                        </div>
                        {status && (
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${status.className}`}
                          >
                            {tr(status.label, lang)}
                          </span>
                        )}
                      </div>
                      {noteText && (
                        <p className="mt-2.5 line-clamp-2 text-[12.5px] leading-[1.45] text-[var(--text-secondary)]">
                          {noteText}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
