"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  ChevronRight,
  HelpCircle,
  Layers,
  LayoutGrid,
  Rocket,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  TUTORIAL_ITEMS,
  TUTORIAL_UI_COPY,
  type TutorialCategory,
  type TutorialItem,
} from "@/data/tutorialData";
import { tr } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

const CATEGORY_ICONS: Record<Exclude<TutorialCategory, "all">, React.ElementType> = {
  "getting-started": Rocket,
  dock: Layers,
  notch: Sparkles,
  widgets: LayoutGrid,
  troubleshooting: Wrench,
};

export function TutorialPage() {
  const { lang, setLang } = useSiteLang("en");
  const copy = TUTORIAL_UI_COPY[lang] ?? TUTORIAL_UI_COPY.en;

  const [selectedCategory, setSelectedCategory] = useState<TutorialCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(TUTORIAL_ITEMS[0]?.id ?? "");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TUTORIAL_ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (!q) return true;
      const title = tr(item.title, lang).toLowerCase();
      const summary = tr(item.summary, lang).toLowerCase();
      const stepsText = (item.steps[lang] ?? item.steps.en).join(" ").toLowerCase();
      return title.includes(q) || summary.includes(q) || stepsText.includes(q);
    });
  }, [searchQuery, selectedCategory, lang]);

  const activeItem: TutorialItem | null = useMemo(() => {
    if (filteredItems.length === 0) return null;
    return filteredItems.find((item) => item.id === selectedId) ?? filteredItems[0];
  }, [filteredItems, selectedId]);

  const activeIndex = activeItem
    ? filteredItems.findIndex((item) => item.id === activeItem.id)
    : -1;
  const prevItem = activeIndex > 0 ? filteredItems[activeIndex - 1] : null;
  const nextItem =
    activeIndex >= 0 && activeIndex < filteredItems.length - 1
      ? filteredItems[activeIndex + 1]
      : null;

  const activeSteps = activeItem ? (activeItem.steps[lang] ?? activeItem.steps.en) : [];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[500px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-7 sm:px-6 sm:pt-10">
        {/* Clean Single Breadcrumb Row */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {copy.backHome}
        </Link>

        {/* Compact Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
              <BookOpen className="h-3 w-3" />
              {copy.badge}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
              {copy.heading}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.subheading}
            </p>
          </div>

          {/* Search Field aligned beside Title */}
          {TUTORIAL_ITEMS.length > 0 && (
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-xs text-[var(--text-primary)] shadow-xs placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
              />
            </div>
          )}
        </motion.div>

        {TUTORIAL_ITEMS.length === 0 ? (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="surface-card mt-8 rounded-[28px] p-8 text-center sm:p-14"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2878FF]/25 bg-[#2878FF]/10 text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {copy.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.emptyDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/#preview"
                className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition"
              >
                {copy.viewPreview}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#faq"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#2878FF] dark:text-[#31C8FF]" />
                {copy.quickFaq}
              </Link>
              <Link
                href="/bug-report"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#DC405B]/40 hover:text-[#DC405B] dark:hover:border-[#FF647C]/40 dark:hover:text-[#FF647C]"
              >
                <Bug className="h-3.5 w-3.5" />
                {copy.reportBug}
              </Link>
            </div>
          </motion.section>
        ) : (
          <section className="mt-6 space-y-6">
            {/* Clean Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(copy.categories) as TutorialCategory[]).map((cat) => {
                const count =
                  cat === "all"
                    ? TUTORIAL_ITEMS.length
                    : TUTORIAL_ITEMS.filter((i) => i.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-[#2878FF] bg-[#2878FF] text-white shadow-[0_6px_16px_-6px_rgba(40,120,255,0.65)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{copy.categories[cat]}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredItems.length === 0 ? (
              <div className="surface-card flex flex-col items-center justify-center gap-3 rounded-3xl p-10 text-center">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  “{searchQuery || copy.categories[selectedCategory]}” — 0
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#2878FF]/45"
                >
                  {copy.categories.all}
                </button>
              </div>
            ) : (
              /* Sleek Split Docs Layout: Scannable List (Left) + Single Focused Reader (Right) */
              <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
                {/* Left Topic Selector Rail */}
                <aside className="space-y-2">
                  {filteredItems.map((item) => {
                    const isSelected = activeItem?.id === item.id;
                    const Icon = CATEGORY_ICONS[item.category];
                    const itemSteps = item.steps[lang] ?? item.steps.en;

                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          aria-expanded={isSelected}
                          className={`group flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-[#2878FF]/45 bg-[var(--bg-surface)] shadow-[0_10px_28px_-14px_rgba(40,120,255,0.32)] dark:border-[#31C8FF]/45"
                              : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${
                              isSelected
                                ? "bg-[#2878FF] text-white"
                                : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] group-hover:text-[#2878FF] dark:group-hover:text-[#31C8FF]"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:text-[#31C8FF]">
                                {copy.categories[item.category]}
                              </span>
                              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                                {itemSteps.length} steps
                              </span>
                            </div>
                            <p
                              className={`mt-1 line-clamp-2 text-[13px] font-semibold leading-snug ${
                                isSelected
                                  ? "text-[var(--text-primary)]"
                                  : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {tr(item.title, lang)}
                            </p>
                          </div>

                          <ChevronRight
                            className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                              isSelected
                                ? "rotate-90 text-[#2878FF] lg:rotate-0 dark:text-[#31C8FF]"
                                : "text-[var(--text-muted)] opacity-55"
                            }`}
                          />
                        </button>

                        {/* Mobile Accordion Content (only expanded item on < lg) */}
                        {isSelected && (
                          <div className="surface-card mt-2 rounded-2xl p-4 lg:hidden">
                            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                              {tr(item.summary, lang)}
                            </p>
                            <ol className="mt-4 space-y-2.5">
                              {itemSteps.map((step, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                                >
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878FF]/12 font-mono text-[10px] font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </aside>

                {/* Desktop Focused Guide Reader */}
                {activeItem && (
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="surface-card hidden rounded-3xl p-7 lg:block"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
                          {React.createElement(CATEGORY_ICONS[activeItem.category], {
                            className: "h-3 w-3",
                          })}
                          {copy.categories[activeItem.category]}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {activeIndex + 1} / {filteredItems.length}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                        {tr(activeItem.title, lang)}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {tr(activeItem.summary, lang)}
                      </p>

                      {/* Clean Numbered Step Cards */}
                      <ol className="mt-6 space-y-3">
                        {activeSteps.map((step, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-4 transition hover:border-[var(--border-strong)]"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#2878FF]/12 font-mono text-xs font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="pt-0.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                              {step}
                            </p>
                          </li>
                        ))}
                      </ol>

                      {/* Bottom Navigation between Guides */}
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                        {prevItem ? (
                          <button
                            type="button"
                            onClick={() => setSelectedId(prevItem.id)}
                            className="inline-flex max-w-[46%] items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[#2878FF]/40 hover:text-[var(--text-primary)]"
                          >
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{tr(prevItem.title, lang)}</span>
                          </button>
                        ) : (
                          <Link
                            href="/bug-report"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[#DC405B] dark:hover:text-[#FF647C]"
                          >
                            <Bug className="h-3.5 w-3.5" />
                            {copy.reportBug}
                          </Link>
                        )}

                        {nextItem && (
                          <button
                            type="button"
                            onClick={() => setSelectedId(nextItem.id)}
                            className="ml-auto inline-flex max-w-[48%] items-center gap-2 rounded-xl border border-[#2878FF]/30 bg-[#2878FF]/8 px-3.5 py-2 text-right text-xs font-semibold text-[#2878FF] transition hover:bg-[#2878FF]/14 dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/10 dark:text-[#31C8FF]"
                          >
                            <span className="truncate">{tr(nextItem.title, lang)}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          </button>
                        )}
                      </div>
                    </motion.article>
                  </AnimatePresence>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
