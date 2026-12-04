"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { UI_COPY } from "@/data/translations/uiCopy";
import type { Lang } from "@/lib/i18n";

const TOAST_DISMISSED_KEY = "wizzly_pro_survey_toast_dismissed_v1";
const SURVEY_SUBMITTED_KEY = "wizzly_pro_survey_submitted_v1";

export function ProSurveyToast({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);
  const copy = UI_COPY[lang]?.toast ?? UI_COPY.en.toast;

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(TOAST_DISMISSED_KEY) === "1";
      const submitted = localStorage.getItem(SURVEY_SUBMITTED_KEY) === "1";
      if (dismissed || submitted) return;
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
          <div className="rounded-2xl border border-[#2878FF]/28 bg-[var(--bg-surface)]/95 p-3.5 shadow-[0_18px_46px_-14px_rgba(16,29,54,0.28)] backdrop-blur-xl dark:border-[#31C8FF]/28 dark:bg-[#111D38]/95 dark:shadow-[0_22px_54px_-12px_rgba(2,6,18,0.88)]">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <p className="text-xs font-bold text-[var(--text-primary)]">{copy.title}</p>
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

            <p className="mt-2 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
              {copy.body}
            </p>

            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleDismiss}
                className="rounded-lg px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                {copy.dismiss}
              </button>
              <Link
                href="/survey"
                className="inline-flex items-center gap-1 rounded-full bg-[#2878FF] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(40,120,255,0.75)] transition hover:bg-[#1765E8] dark:hover:bg-[#4590FF]"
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
