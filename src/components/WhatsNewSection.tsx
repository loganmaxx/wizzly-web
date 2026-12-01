"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldAlert, Sparkles, Wrench, Zap } from "lucide-react";
import { RELEASE_NOTES_HISTORY, WIZZLY_META, type Lang } from "@/data/wizzlyData";

type NoteTab = "added" | "changed" | "fixed";

export function WhatsNewSection({ lang }: { lang: Lang }) {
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
      ? "border-[#1e96fc]/30 bg-[#1e96fc]/10 text-[#1272c8] dark:border-[#38bdf8]/30 dark:bg-[#38bdf8]/12 dark:text-[#7dd3fc]"
      : activeTab === "changed"
        ? "border-[#9b5cff]/30 bg-[#9b5cff]/10 text-[#7c3aed] dark:border-[#c084fc]/30 dark:bg-[#c084fc]/12 dark:text-[#e9d5ff]"
        : "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#15803d] dark:border-[#4ade80]/30 dark:bg-[#4ade80]/12 dark:text-[#86efac]";

  return (
    <section id="whats-new" className="mt-20 scroll-mt-24 sm:mt-24">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b5cff] dark:text-[#c084fc]">
            {lang === "id"
              ? `Catatan Rilis • v${activeRelease.version}`
              : `Changelog • v${activeRelease.version}`}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
            {lang === "id"
              ? `Apa yang baru di v${activeRelease.version}.`
              : `What's new in v${activeRelease.version}.`}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {activeRelease.summary[lang]}
          </p>
        </div>

        {/* Version Switcher & Date */}
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            {RELEASE_NOTES_HISTORY.map((rel) => (
              <button
                key={rel.version}
                type="button"
                onClick={() => {
                  setSelectedVersion(rel.version);
                  setActiveTab("added");
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                  rel.version === activeRelease.version
                    ? "bg-[#18173a] font-semibold text-white dark:bg-[#f4f6ff] dark:text-[#141330]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                v{rel.version}
                {rel.withdrawn && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-rose-500"
                    title={
                      lang === "id"
                        ? `Ditarik — update ke v${WIZZLY_META.version}`
                        : `Withdrawn — update to v${WIZZLY_META.version}`
                    }
                  />
                )}
              </button>
            ))}
          </div>
          <span className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-muted)]">
            {activeRelease.date}
          </span>
        </div>
      </div>

      {/* Focused Single-Panel Changelog Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        className="surface-card rounded-3xl p-5 sm:p-7"
      >
        {activeRelease.notice && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5 dark:bg-rose-500/[0.08]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-rose-900 dark:text-rose-100">
                {activeRelease.notice.title[lang]}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-rose-800/80 dark:text-zinc-300">
                {activeRelease.notice.detail[lang]}
              </p>
            </div>
          </div>
        )}

        {/* Segmented Category Tabs */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 dark:bg-black/35">
            {(
              [
                {
                  id: "added",
                  label:
                    lang === "id"
                      ? `Baru (${activeRelease.added.length})`
                      : `Added (${activeRelease.added.length})`,
                  icon: Sparkles,
                },
                {
                  id: "changed",
                  label:
                    lang === "id"
                      ? `Ditingkatkan (${activeRelease.changed.length})`
                      : `Improved (${activeRelease.changed.length})`,
                  icon: Zap,
                },
                {
                  id: "fixed",
                  label:
                    lang === "id"
                      ? `Diperbaiki (${activeRelease.fixed.length})`
                      : `Fixed (${activeRelease.fixed.length})`,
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
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-[#18173a] text-white shadow-sm dark:bg-[#f4f6ff] dark:text-[#141330]"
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
            className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 md:grid-cols-2"
          >
            {items.map((item) => (
              <div
                key={item.title.en}
                className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-3.5 dark:bg-white/[0.025]"
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${badgeAccent}`}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold leading-snug text-[var(--text-primary)] sm:text-[13px]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {item.detail[lang]}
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
