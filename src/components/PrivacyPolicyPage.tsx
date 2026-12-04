"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { UI_COPY } from "@/data/translations/uiCopy";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useSiteLang } from "@/lib/sitePreferences";

export function PrivacyPolicyPage() {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const copy = UI_COPY[lang]?.privacyPage ?? UI_COPY.en.privacyPage;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[460px]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
            <ShieldCheck className="h-3 w-3" />
            {copy.badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">{copy.updated}</p>
        </motion.div>

        <div className="surface-card mt-8 space-y-6 rounded-3xl p-6 sm:p-8">
          {copy.sections.map((section) => (
            <section
              key={section.title}
              className="space-y-2 border-b border-[var(--border-hairline)] pb-5 last:border-b-0 last:pb-0"
            >
              <h2 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                {section.title}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
