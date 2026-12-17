"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Crown,
  HelpCircle,
  Info,
  Layers,
  LayoutGrid,
  Lightbulb,
  Rocket,
  Search,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  getAllWikiQaItems,
  TUTORIAL_ITEMS,
  TUTORIAL_UI_COPY,
  type DocTier,
  type TutorialCategory,
  type TutorialItem,
  type WikiBlock,
  type WikiSection,
} from "@/data/tutorialData";
import { tr, type Lang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

const CATEGORY_ICONS: Record<Exclude<TutorialCategory, "all">, React.ElementType> = {
  "getting-started": Rocket,
  dock: Layers,
  notch: Sparkles,
  spotlight: Terminal,
  widgets: LayoutGrid,
  pro: Crown,
  troubleshooting: Wrench,
};

/**
 * Safely renders inline markdown spans (`code`, **bold**, *italic*) as React nodes.
 */
function RichInline({ text }: { text: string }) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {tokens.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code
              key={idx}
              className="mx-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 px-1.5 py-0.5 font-mono text-[0.88em] font-semibold text-[#101D36] dark:border-[#2C4266] dark:bg-[#172644] dark:text-[#7CE0FF]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return (
            <strong key={idx} className="font-semibold text-[var(--text-primary)]">
              <RichInline text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
          return (
            <em key={idx} className="italic text-[var(--text-secondary)]">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function TierBadge({
  tier,
  labels,
}: {
  tier: DocTier;
  labels: { free: string; pro: string; mixed: string };
}) {
  if (tier === "pro") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#C78318]/35 bg-[#C78318]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#9B620E] dark:border-[#FFBD59]/35 dark:bg-[#FFBD59]/12 dark:text-[#FFBD59]">
        <Crown className="h-2.5 w-2.5" />
        {labels.pro}
      </span>
    );
  }
  if (tier === "mixed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
        {labels.mixed}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]">
      {labels.free}
    </span>
  );
}

function WikiBlockView({ block }: { block: WikiBlock }) {
  if (block.type === "paragraph") {
    return (
      <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
        <RichInline text={block.text} />
      </p>
    );
  }

  if (block.type === "steps") {
    return (
      <ol className="space-y-2.5">
        {block.items.map((step, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-3.5 transition hover:border-[var(--border-strong)]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#2878FF]/12 font-mono text-[11px] font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="pt-0.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
              <RichInline text={step} />
            </p>
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === "bullets") {
    return (
      <ul className="space-y-2">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)]/80 bg-[var(--bg-canvas)]/60 px-3.5 py-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
            <span>
              <RichInline text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "callout") {
    const tone = block.tone ?? "info";
    const styles =
      tone === "warning"
        ? {
            wrap: "border-[#C78318]/35 bg-[#C78318]/10 dark:border-[#FFBD59]/30 dark:bg-[#FFBD59]/[0.08]",
            icon: "text-[#C78318] dark:text-[#FFBD59]",
            title: "text-[#9B620E] dark:text-[#FFBD59]",
            Icon: AlertTriangle,
          }
        : tone === "tip"
          ? {
              wrap: "border-[#159B68]/30 bg-[#159B68]/10 dark:border-[#38D996]/30 dark:bg-[#38D996]/[0.08]",
              icon: "text-[#159B68] dark:text-[#38D996]",
              title: "text-[#0F7B52] dark:text-[#38D996]",
              Icon: Lightbulb,
            }
          : {
              wrap: "border-[#2878FF]/25 bg-[#2878FF]/8 dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/[0.08]",
              icon: "text-[#2878FF] dark:text-[#31C8FF]",
              title: "text-[#1765E8] dark:text-[#31C8FF]",
              Icon: Info,
            };

    const IconComp = styles.Icon;
    return (
      <div className={`flex items-start gap-3 rounded-2xl border p-3.5 ${styles.wrap}`}>
        <IconComp className={`mt-0.5 h-4 w-4 shrink-0 ${styles.icon}`} />
        <div className="min-w-0 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
          {block.title && (
            <p className={`mb-0.5 font-semibold ${styles.title}`}>{block.title}</p>
          )}
          <p>
            <RichInline text={block.text} />
          </p>
        </div>
      </div>
    );
  }

  if (block.type === "table") {
    return (
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65">
        <table className="w-full border-collapse text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65">
              {block.headers.map((h, i) => (
                <th
                  key={i}
                  className="px-3.5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]/70">
            {block.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="transition hover:bg-[var(--bg-elevated)]/35"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3.5 py-2.5 align-top leading-relaxed text-[var(--text-secondary)]"
                  >
                    <RichInline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === "code") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0C152B] text-[#E6EEFF] dark:border-[#263957] dark:bg-[#070E20]">
        {block.caption && (
          <div className="border-b border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10.5px] font-semibold text-[#8CB4FF]">
            {block.caption}
          </div>
        )}
        <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-[1.45] text-[#D7E4FF]">
          {block.content}
        </pre>
      </div>
    );
  }

  if (block.type === "qa") {
    return (
      <div className="space-y-2.5">
        {block.items.map((qa, idx) => (
          <details
            key={idx}
            open
            className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 transition open:border-[#2878FF]/30 dark:open:border-[#31C8FF]/30"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-3.5 text-[13px] font-semibold text-[var(--text-primary)] marker:hidden">
              <span className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#2878FF]/12 font-mono text-[10px] font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                  Q
                </span>
                <span className="leading-snug">{qa.q}</span>
              </span>
              <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-[var(--border-hairline)]/70 px-3.5 pb-3.5 pt-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#159B68]/12 font-mono text-[10px] font-bold text-[#159B68] dark:bg-[#38D996]/15 dark:text-[#38D996]">
                  A
                </span>
                <p className="min-w-0 flex-1">
                  <RichInline text={qa.a} />
                </p>
              </div>
            </div>
          </details>
        ))}
      </div>
    );
  }

  return null;
}

function getSectionsSearchText(sections: WikiSection[] | undefined): string {
  if (!sections) return "";
  const chunks: string[] = [];
  for (const sec of sections) {
    chunks.push(sec.title);
    for (const block of sec.blocks) {
      if (block.type === "paragraph") chunks.push(block.text);
      else if (block.type === "steps" || block.type === "bullets") chunks.push(block.items.join(" "));
      else if (block.type === "callout") chunks.push(block.title ?? "", block.text);
      else if (block.type === "table") {
        chunks.push(block.headers.join(" "), block.rows.flat().join(" "));
      } else if (block.type === "qa") {
        chunks.push(block.items.map((i) => `${i.q} ${i.a}`).join(" "));
      }
    }
  }
  return chunks.join(" ").toLowerCase();
}

function getGuideBadgeMeta(item: TutorialItem, lang: Lang, copy: (typeof TUTORIAL_UI_COPY)["en"]) {
  const sections = item.sections?.[lang] ?? item.sections?.en;
  if (sections && sections.length > 0) {
    const qaCount = sections.reduce(
      (acc, sec) =>
        acc +
        sec.blocks.reduce((bAcc, b) => (b.type === "qa" ? bAcc + b.items.length : bAcc), 0),
      0
    );
    if (qaCount > 0) {
      return `${sections.length} ${copy.sectionsUnit} · ${qaCount} ${copy.qaUnit}`;
    }
    return `${sections.length} ${copy.sectionsUnit}`;
  }
  const steps = item.steps?.[lang] ?? item.steps?.en ?? [];
  return `${steps.length} ${copy.stepsUnit}`;
}

export function TutorialPage() {
  const { lang, setLang } = useSiteLang("en");
  const copy = TUTORIAL_UI_COPY[lang] ?? TUTORIAL_UI_COPY.en;

  const [activeTab, setActiveTab] = useState<"guides" | "qa">("guides");
  const [selectedCategory, setSelectedCategory] = useState<TutorialCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(TUTORIAL_ITEMS[0]?.id ?? "");
  const [openQaId, setOpenQaId] = useState<string | null>(null);

  // Support URL query params (?guide=..., ?tab=qa, ?category=...) & hash anchors
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const guideParam = params.get("guide");
    const tabParam = params.get("tab");
    const catParam = params.get("category") as TutorialCategory | null;

    if (tabParam === "qa") {
      setActiveTab("qa");
    }
    if (catParam && Object.keys(copy.categories).includes(catParam)) {
      setSelectedCategory(catParam);
    }
    if (guideParam) {
      const found = TUTORIAL_ITEMS.find(
        (i) => i.id === guideParam || i.slug === guideParam
      );
      if (found) {
        setSelectedId(found.id);
        setActiveTab("guides");
      }
    }
  }, [copy.categories]);

  const tierLabels = useMemo(
    () => ({
      free: copy.tierFree,
      pro: copy.tierPro,
      mixed: copy.tierMixed,
    }),
    [copy.tierFree, copy.tierPro, copy.tierMixed]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TUTORIAL_ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (!q) return true;
      const title = tr(item.title, lang).toLowerCase();
      const summary = tr(item.summary, lang).toLowerCase();
      const stepsText = (item.steps?.[lang] ?? item.steps?.en ?? []).join(" ").toLowerCase();
      const sectionsText = getSectionsSearchText(item.sections?.[lang] ?? item.sections?.en);
      return (
        title.includes(q) ||
        summary.includes(q) ||
        stepsText.includes(q) ||
        sectionsText.includes(q)
      );
    });
  }, [searchQuery, selectedCategory, lang]);

  const allQaItems = useMemo(() => getAllWikiQaItems(lang), [lang]);

  const filteredQaItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allQaItems.filter((qa) => {
      if (selectedCategory !== "all" && qa.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        qa.q.toLowerCase().includes(q) ||
        qa.a.toLowerCase().includes(q) ||
        qa.guideTitle.toLowerCase().includes(q) ||
        qa.sectionTitle.toLowerCase().includes(q)
      );
    });
  }, [allQaItems, searchQuery, selectedCategory]);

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

  const activeSections = activeItem
    ? (activeItem.sections?.[lang] ?? activeItem.sections?.en ?? null)
    : null;
  const activeSteps = activeItem
    ? (activeItem.steps?.[lang] ?? activeItem.steps?.en ?? [])
    : [];

  const jumpToGuideSection = (guideId: string, sectionId?: string) => {
    setActiveTab("guides");
    setSelectedCategory("all");
    setSearchQuery("");
    setSelectedId(guideId);
    if (sectionId && typeof window !== "undefined") {
      window.setTimeout(() => {
        const el = document.getElementById(`wiki-sec-${sectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    }
  };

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
          <div className="relative w-full shrink-0 md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === "qa" ? copy.searchQaPlaceholder : copy.searchPlaceholder
              }
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] shadow-xs placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
            />
          </div>
        </motion.div>

        {/* Mode Switcher: Wiki & Tutorials vs Q&A Explorer */}
        <section className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setActiveTab("guides")}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === "guides"
                    ? "bg-[#2878FF] text-white shadow-[0_6px_16px_-6px_rgba(40,120,255,0.65)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{copy.tabGuides}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    activeTab === "guides"
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                  }`}
                >
                  {TUTORIAL_ITEMS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("qa")}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === "qa"
                    ? "bg-[#2878FF] text-white shadow-[0_6px_16px_-6px_rgba(40,120,255,0.65)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{copy.tabQa}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    activeTab === "qa"
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                  }`}
                >
                  {allQaItems.length}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Link
                href="/#faq"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[#2878FF]/40 hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
              >
                <HelpCircle className="h-3 w-3" />
                {copy.quickFaq}
              </Link>
              <Link
                href="/bug-report"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[#DC405B]/40 hover:text-[#DC405B] dark:hover:text-[#FF647C]"
              >
                <Bug className="h-3 w-3" />
                {copy.reportBug}
              </Link>
            </div>
          </div>

          {/* Clean Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(copy.categories) as TutorialCategory[]).map((cat) => {
              const count =
                activeTab === "qa"
                  ? cat === "all"
                    ? allQaItems.length
                    : allQaItems.filter((q) => q.category === cat).length
                  : cat === "all"
                    ? TUTORIAL_ITEMS.length
                    : TUTORIAL_ITEMS.filter((i) => i.category === cat).length;
              if (count === 0 && cat !== "all") return null;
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

          {activeTab === "qa" ? (
            /* Q&A Explorer View */
            filteredQaItems.length === 0 ? (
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
              <div className="grid gap-3">
                {filteredQaItems.map((qa, idx) => {
                  const isOpen =
                    openQaId === qa.id ||
                    Boolean(searchQuery.trim()) ||
                    (openQaId === null && idx === 0);
                  const CatIcon = CATEGORY_ICONS[qa.category];
                  return (
                    <div
                      key={qa.id}
                      className="surface-card overflow-hidden rounded-2xl transition hover:border-[var(--border-strong)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenQaId(isOpen && !searchQuery.trim() ? "" : qa.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2878FF]/20 bg-[#2878FF]/8 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2878FF] dark:border-[#31C8FF]/20 dark:bg-[#31C8FF]/10 dark:text-[#31C8FF]">
                              <CatIcon className="h-2.5 w-2.5" />
                              {copy.categories[qa.category]}
                            </span>
                            <TierBadge tier={qa.tier} labels={tierLabels} />
                            <span className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                              {qa.guideTitle}
                            </span>
                          </div>
                          <p className="text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[15px]">
                            {qa.q}
                          </p>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                            isOpen ? "rotate-180 text-[#2878FF] dark:text-[#31C8FF]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5">
                          <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                            <RichInline text={qa.a} />
                          </p>
                          <div className="mt-3 flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => jumpToGuideSection(qa.guideId, qa.sectionId)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/8 px-3 py-1 text-[11px] font-semibold text-[#2878FF] transition hover:bg-[#2878FF]/15 dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/10 dark:text-[#31C8FF]"
                            >
                              <span>{copy.openFullGuide}</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          ) : filteredItems.length === 0 ? (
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
            /* Split Docs Layout: Topic Selector Rail (Left) + Rich Wiki Reader (Right) */
            <div className="grid items-start gap-6 lg:grid-cols-[330px_1fr]">
              {/* Left Topic Selector Rail */}
              <aside className="space-y-2 lg:sticky lg:top-20">
                {filteredItems.map((item) => {
                  const isSelected = activeItem?.id === item.id;
                  const Icon = CATEGORY_ICONS[item.category];
                  const itemSections = item.sections?.[lang] ?? item.sections?.en;
                  const itemSteps = item.steps?.[lang] ?? item.steps?.en ?? [];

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
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:text-[#31C8FF]">
                              {copy.categories[item.category]}
                            </span>
                            {item.tier === "pro" && (
                              <span className="rounded-full bg-[#C78318]/12 px-1.5 py-0.2 font-mono text-[9.5px] font-bold text-[#9B620E] dark:bg-[#FFBD59]/15 dark:text-[#FFBD59]">
                                PRO
                              </span>
                            )}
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
                          <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                            {getGuideBadgeMeta(item, lang, copy)}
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

                      {/* Mobile Accordion Content (expanded below selected item on < lg) */}
                      {isSelected && (
                        <div className="surface-card mt-2 space-y-5 rounded-2xl p-4 lg:hidden">
                          <div className="flex flex-wrap items-center gap-2">
                            <TierBadge tier={item.tier} labels={tierLabels} />
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">
                              {item.updatedAt}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {tr(item.summary, lang)}
                          </p>

                          {itemSections ? (
                            <div className="space-y-6">
                              {itemSections.map((sec) => (
                                <section key={sec.id} className="space-y-3">
                                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                                    {sec.title}
                                  </h3>
                                  <div className="space-y-3">
                                    {sec.blocks.map((block, bIdx) => (
                                      <WikiBlockView key={bIdx} block={block} />
                                    ))}
                                  </div>
                                </section>
                              ))}
                            </div>
                          ) : (
                            <ol className="space-y-2.5">
                              {itemSteps.map((step, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                                >
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878FF]/12 font-mono text-[10px] font-bold text-[#2878FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span>
                                    <RichInline text={step} />
                                  </span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </aside>

              {/* Desktop Focused Wiki / Guide Reader */}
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
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/25 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
                          {React.createElement(CATEGORY_ICONS[activeItem.category], {
                            className: "h-3 w-3",
                          })}
                          {copy.categories[activeItem.category]}
                        </span>
                        <TierBadge tier={activeItem.tier} labels={tierLabels} />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {activeItem.updatedAt} · {activeIndex + 1} / {filteredItems.length}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {tr(activeItem.title, lang)}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tr(activeItem.summary, lang)}
                    </p>

                    {/* Section Table of Contents Pills */}
                    {activeSections && activeSections.length > 1 && (
                      <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-3.5">
                        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          {copy.tocLabel}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeSections.map((sec) => (
                            <a
                              key={sec.id}
                              href={`#wiki-sec-${sec.id}`}
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-secondary)] transition hover:border-[#2878FF]/45 hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
                            >
                              {sec.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Rich Wiki Sections OR Simple Numbered Steps */}
                    {activeSections ? (
                      <div className="mt-7 space-y-8">
                        {activeSections.map((sec) => (
                          <section
                            key={sec.id}
                            id={`wiki-sec-${sec.id}`}
                            className="scroll-mt-24 space-y-3.5 border-t border-[var(--border-hairline)]/65 pt-6 first:border-t-0 first:pt-0"
                          >
                            <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                              {sec.title}
                            </h3>
                            <div className="space-y-3.5">
                              {sec.blocks.map((block, bIdx) => (
                                <WikiBlockView key={bIdx} block={block} />
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : (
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
                              <RichInline text={step} />
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Bottom Navigation between Guides */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                      {prevItem ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(prevItem.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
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
                          onClick={() => {
                            setSelectedId(nextItem.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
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
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
