"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { UI_COPY } from "@/data/translations/uiCopy";
import type { Lang } from "@/lib/i18n";

const TOAST_DISMISSED_KEY = "wizzly_pro_v1_trial_toast_dismissed_v1";

export function ProSurveyToast({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);
  const copy = UI_COPY[lang]?.toast ?? UI_COPY.en.toast;

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(TOAST_DISMISSED_KEY) === "1";
      if (dismissed) return;
    } catch {
      // Ignore storage errors
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(TOAST_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="pointer-events-auto fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[348px]"
        >
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-4 shadow-[0_18px_46px_-14px_rgba(11,21,40,0.2)] backdrop-blur-xl dark:bg-[#0E172E]/95 dark:shadow-[0_22px_54px_-12px_rgba(2,6,18,0.88)]">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <p className="font-display text-[13px] font-bold text-[var(--text-primary)]">{copy.title}</p>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label={copy.dismiss}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {copy.body}
            </p>

            <div className="mt-3.5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleDismiss}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                {copy.dismiss}
              </button>
              <Link
                href="/pro"
                className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition"
              >
                <span>{copy.cta}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
