"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldAlert, Sparkles, Wrench, Zap } from "lucide-react";
import { RELEASE_NOTES_HISTORY, WIZZLY_META, type Lang } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { tr } from "@/lib/i18n";

type NoteTab = "added" | "changed" | "fixed";

export function WhatsNewSection({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang]?.changelog ?? UI_COPY.en.changelog;
  const [selectedVersion, setSelectedVersion] = useState(RELEASE_NOTES_HISTORY[0].version);
  const [activeTab, setActiveTab] = useState<NoteTab>("added");

  const activeRelease =
    RELEASE_NOTES_HISTORY.find((r) => r.version === selectedVersion) ??
    RELEASE_NOTES_HISTORY[0];

  const items =
    activeTab === "added"
      ? activeRelease.added
      : activeTab === "changed"
        ? activeRelease.changed
        : activeRelease.fixed;

  const badgeAccent =
    activeTab === "added"
      ? "bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]"
      : activeTab === "changed"
        ? "bg-[#0EA5E9]/10 text-[#0284C7] dark:bg-[#60A5FA]/12 dark:text-[#60A5FA]"
        : "bg-[#0F9F6E]/10 text-[#0F9F6E] dark:bg-[#34D399]/12 dark:text-[#34D399]";

  return (
    <section id="whats-new" className="mt-24 scroll-mt-24 sm:mt-28">
      {/* Balanced Editorial Header — no narrow squished column */}
      <div className="mb-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-eyebrow">
              {copy.eyebrowPrefix.replace("{version}", activeRelease.version)}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              {copy.titlePrefix.replace("{version}", activeRelease.version)}
            </h2>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)]">
            {activeRelease.date}
          </span>
        </div>

        <p className="mt-3 max-w-3xl text-[14.5px] leading-[1.68] text-[var(--text-secondary)] text-pretty sm:text-[15px]">
          {tr(activeRelease.summary, lang)}
        </p>

        {/* Clean Dedicated Version Switcher Row */}
        <div className="mt-6 flex items-center overflow-x-auto pb-1 no-scrollbar">
          <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            {RELEASE_NOTES_HISTORY.map((rel) => {
              const active = rel.version === activeRelease.version;
              return (
                <button
                  key={rel.version}
                  type="button"
                  onClick={() => {
                    setSelectedVersion(rel.version);
                    setActiveTab("added");
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "bg-[#2563EB] font-semibold text-white shadow-sm"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>v{rel.version}</span>
                  {rel.withdrawn && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? "bg-rose-200" : "bg-rose-500"
                      }`}
                      title={copy.withdrawnHint.replace("{version}", WIZZLY_META.version)}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Single-Panel Changelog Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        {activeRelease.notice && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/8 p-4 dark:bg-rose-500/[0.08]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-rose-900 dark:text-rose-100">
                {tr(activeRelease.notice.title, lang)}
              </p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-rose-800/80 dark:text-zinc-300">
                {tr(activeRelease.notice.detail, lang)}
              </p>
            </div>
          </div>
        )}

        {/* Segmented Category Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-subtle)] p-1 dark:bg-white/[0.04]">
            {(
              [
                {
                  id: "added",
                  label: `${copy.added} (${activeRelease.added.length})`,
                  icon: Sparkles,
                },
                {
                  id: "changed",
                  label: `${copy.improved} (${activeRelease.changed.length})`,
                  icon: Zap,
                },
                {
                  id: "fixed",
                  label: `${copy.fixed} (${activeRelease.fixed.length})`,
                  icon: Wrench,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm dark:bg-[#2563EB] dark:text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Scannable Changelog Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeRelease.version}-${activeTab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid max-h-[440px] gap-3.5 overflow-y-auto pr-1 md:grid-cols-2"
          >
            {items.map((item) => (
              <div
                key={item.title.en}
                className="tonal-tile flex items-start gap-3.5 rounded-2xl p-4"
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${badgeAccent}`}
                >
                  <Check className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-bold leading-snug text-[var(--text-primary)]">
                    {tr(item.title, lang)}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                    {tr(item.detail, lang)}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
