"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { KOFI_CHECKOUT_ENABLED } from "@/lib/paymentChannels";

/** Shared default before /api/checkout responds. Normal base price is Rp 49.000 / $3.99. */
export const DEFAULT_PRO_PRICE = {
  idr: 49_000,
  baseIdr: 49_000,
  promoActive: false,
  promoLabel: null as string | null,
  usd: 3.99,
  baseUsd: 3.99,
  kofiPromoActive: false,
  kofiPromoLabel: null as string | null,
};

export interface ProPriceDisplay {
  free: string;
  pro: string;
  basePro: string | null;
  promoLabel: string | null;
}

/** The Pro price as set in the admin panel, in rupiah for Indonesian and in dollars otherwise. */
export function useProPrice(lang: Lang): ProPriceDisplay {
  const [price, setPrice] = useState(DEFAULT_PRO_PRICE);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/checkout", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled || !data?.ok) return;
        const idr = data.amountIdr > 0 ? data.amountIdr : DEFAULT_PRO_PRICE.idr;
        const baseIdr = data.basePriceIdr > 0 ? data.basePriceIdr : idr;
        const usd = data.kofiPriceUsd > 0 ? data.kofiPriceUsd : DEFAULT_PRO_PRICE.usd;
        const baseUsd = data.kofiBasePriceUsd > 0 ? data.kofiBasePriceUsd : usd;
        const promoActive = Boolean(data.promoActive) && baseIdr > idr;
        const kofiPromoActive = Boolean(data.kofiPromoActive) && baseUsd > usd;
        const pctIdr =
          typeof data.effectiveDiscountPercent === "number" && data.effectiveDiscountPercent > 0
            ? Math.round(data.effectiveDiscountPercent)
            : baseIdr > idr
              ? Math.round(((baseIdr - idr) / baseIdr) * 100)
              : 0;
        const pctUsd =
          typeof data.kofiEffectiveDiscountPercent === "number" && data.kofiEffectiveDiscountPercent > 0
            ? Math.round(data.kofiEffectiveDiscountPercent)
            : baseUsd > usd
              ? Math.round(((baseUsd - usd) / baseUsd) * 100)
              : 0;
        setPrice({
          idr,
          baseIdr,
          promoActive,
          promoLabel:
            typeof data.promoLabel === "string" && data.promoLabel.trim()
              ? data.promoLabel.trim()
              : promoActive && pctIdr > 0
                ? `-${pctIdr}%`
                : null,
          usd,
          baseUsd,
          kofiPromoActive,
          kofiPromoLabel:
            typeof data.kofiPromoLabel === "string" && data.kofiPromoLabel.trim()
              ? data.kofiPromoLabel.trim()
              : kofiPromoActive && pctUsd > 0
                ? `-${pctUsd}%`
                : null,
        });
      })
      .catch(() => {
        // Keep the default price
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (lang === "id" || !KOFI_CHECKOUT_ENABLED) {
    return {
      free: "Rp 0",
      pro: `Rp ${price.idr.toLocaleString("id-ID")}`,
      basePro: price.promoActive ? `Rp ${price.baseIdr.toLocaleString("id-ID")}` : null,
      promoLabel: price.promoActive ? price.promoLabel : null,
    };
  }

  return {
    free: "$0",
    pro: `$${price.usd.toFixed(2)}`,
    basePro: price.kofiPromoActive ? `$${price.baseUsd.toFixed(2)}` : null,
    promoLabel: price.kofiPromoActive ? price.kofiPromoLabel : null,
  };
}
