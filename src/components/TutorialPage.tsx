"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Crown,
  Info,
  KeyRound,
  Layers,
  LayoutGrid,
  Lightbulb,
  Rocket,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import { getTutorialHubCopy, type HubTopicId, type TutorialHubUiCopy } from "@/components/tutorialHubCopy";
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

interface HubTopic {
  id: HubTopicId;
  categories: Exclude<TutorialCategory, "all">[];
  icon: React.ElementType;
  accentBg: string;
  accentInk: string;
}

const HUB_TOPICS: HubTopic[] = [
  { id: "start", categories: ["getting-started"], icon: Rocket, accentBg: "bg-[#FFD24A]", accentInk: "text-[#10204A]" },
  { id: "dock", categories: ["dock"], icon: Sparkles, accentBg: "bg-[#1557E6]", accentInk: "text-white" },
  { id: "notch", categories: ["notch"], icon: Layers, accentBg: "bg-[#10B981]", accentInk: "text-white" },
  { id: "widgets", categories: ["widgets"], icon: LayoutGrid, accentBg: "bg-[#F97316]", accentInk: "text-white" },
  { id: "shortcuts", categories: ["spotlight"], icon: KeyRound, accentBg: "bg-[#6366F1]", accentInk: "text-white" },
  { id: "pro", categories: ["pro", "troubleshooting"], icon: Wrench, accentBg: "bg-[#334155]", accentInk: "text-white" },
];

const FEATURED_IDS = [
  "smartscreen-and-direct-install",
  "liquid-glass-guide",
  "wizzly-ai-byok-guide",
  "google-calendar-and-pro-license",
  "troubleshooting-games-uipi-languages",
] as const;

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
              className="mx-0.5 rounded-md border border-[var(--band-border)] bg-[var(--tint-soft)] px-1.5 py-0.5 font-mono text-[0.86em] font-semibold text-[var(--text-primary)]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return (
            <strong key={idx} className="font-bold text-[var(--text-primary)]">
              <RichInline text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
          return (
            <em key={idx} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function TierPill({ tier, hub }: { tier: DocTier; hub: TutorialHubUiCopy }) {
  if (tier === "pro") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD24A]/25 px-2.5 py-0.5 text-[11.5px] font-bold text-[#7C5200] dark:bg-[#FFD24A]/18 dark:text-[#FFD24A]">
        <Crown className="h-3 w-3" strokeWidth={2.4} />
        {hub.tierPro}
      </span>
    );
  }
  if (tier === "mixed") {
    return (
      <span className="inline-flex items-center rounded-full bg-[var(--tint-soft)] px-2.5 py-0.5 text-[11.5px] font-bold text-[#1557E6] dark:text-[#93C5FD]">
        {hub.tierMixed}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11.5px] font-bold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
      {hub.tierFree}
    </span>
  );
}

function CodeBlock({
  caption,
  content,
  hub,
}: {
  caption?: string;
  content: string;
  hub: TutorialHubUiCopy;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(content).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] text-[#E2E8F0] dark:bg-[#111115]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[12px] font-semibold text-white/65">
          {caption ?? "Command"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="tap inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold text-white transition-colors hover:bg-white/20"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? hub.copied : hub.copy}</span>
        </button>
      </div>
      <pre className="menu-scroll overflow-x-auto p-4 font-mono text-[13px] leading-[1.6]">
        {content}
      </pre>
    </div>
  );
}

function WikiBlockView({ block, hub }: { block: WikiBlock; hub: TutorialHubUiCopy }) {
  if (block.type === "paragraph") {
    return (
      <p className="text-[16px] leading-[1.72] text-[var(--text-secondary)]">
        <RichInline text={block.text} />
      </p>
    );
  }

  if (block.type === "steps") {
    return (
      <ol className="divide-y divide-[var(--band-border)]">
        {block.items.map((step, i) => (
          <li key={i} className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tint-soft)] text-[13px] font-extrabold tabular-nums text-[#1557E6] dark:text-[#FFD24A]">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[15.5px] leading-[1.68] text-[var(--text-primary)]">
              <RichInline text={step} />
            </p>
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === "bullets") {
    return (
      <ul className="space-y-2.5">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-[15.5px] leading-[1.68] text-[var(--text-secondary)]"
          >
            <CheckCircle2
              className="mt-1 h-4 w-4 shrink-0 text-[#1557E6] dark:text-[#FFD24A]"
              strokeWidth={2.4}
            />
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
            wrap: "border-amber-500/25 bg-[#FFF7E0] dark:border-amber-400/25 dark:bg-amber-400/10",
            title: "text-amber-900 dark:text-amber-300",
            Icon: AlertTriangle,
          }
        : tone === "tip"
          ? {
              wrap: "border-emerald-500/20 bg-[#ECFDF5] dark:border-emerald-400/22 dark:bg-emerald-400/10",
              title: "text-emerald-900 dark:text-emerald-300",
              Icon: Lightbulb,
            }
          : {
              wrap: "border-[#1557E6]/18 bg-[#EBF3FF] dark:border-blue-400/22 dark:bg-blue-400/10",
              title: "text-[#10204A] dark:text-blue-300",
              Icon: Info,
            };

    const IconComp = styles.Icon;
    return (
      <div className={`flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5 ${styles.wrap}`}>
        <IconComp className={`mt-0.5 h-5 w-5 shrink-0 ${styles.title}`} strokeWidth={2.2} />
        <div className="min-w-0 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          {block.title && (
            <p className={`mb-1 text-[14.5px] font-bold ${styles.title}`}>{block.title}</p>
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
      <div className="overflow-x-auto rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)]">
        <table className="w-full min-w-[460px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="bg-[var(--tint-soft)]">
              {block.headers.map((h, i) => (
                <th key={i} className="px-4 py-3 font-bold text-[var(--text-primary)]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--band-border)]">
            {block.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 align-top leading-relaxed ${
                      cIdx === 0
                        ? "font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)]"
                    }`}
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
    return <CodeBlock caption={block.caption} content={block.content} hub={hub} />;
  }

  if (block.type === "qa") {
    return (
      <div className="divide-y divide-[var(--band-border)] overflow-hidden rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)]">
        {block.items.map((qa, idx) => (
          <details key={idx} className="group" open={idx === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-bold text-[var(--text-primary)] marker:hidden">
              <span>{qa.q}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-4 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
              <RichInline text={qa.a} />
            </p>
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
      else if (block.type === "table") chunks.push(block.headers.join(" "), block.rows.flat().join(" "));
      else if (block.type === "qa") chunks.push(block.items.map((i) => `${i.q} ${i.a}`).join(" "));
    }
  }
  return chunks.join(" ").toLowerCase();
}

function findTopicForItem(item: TutorialItem): HubTopic {
  return (
    HUB_TOPICS.find((t) => t.categories.includes(item.category)) ?? HUB_TOPICS[0]
  );
}

export function TutorialPage() {
  const { lang, setLang } = useSiteLang("en");
  const ui = TUTORIAL_UI_COPY[lang] ?? TUTORIAL_UI_COPY.en;
  const hub = getTutorialHubCopy(lang);
  const searchRef = useRef<HTMLInputElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<HubTopicId | null>(null);
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);

  // Support URL deep links (?guide=..., ?topic=..., ?category=...)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const guideParam = params.get("guide");
    const topicParam = params.get("topic") as HubTopicId | null;
    const catParam = params.get("category") as TutorialCategory | null;

    if (guideParam) {
      const found = TUTORIAL_ITEMS.find((i) => i.id === guideParam || i.slug === guideParam);
      if (found) {
        setSelectedGuideId(found.id);
        setSelectedTopicId(findTopicForItem(found).id);
        return;
      }
    }
    if (topicParam && HUB_TOPICS.some((t) => t.id === topicParam)) {
      setSelectedTopicId(topicParam);
      return;
    }
    if (catParam && catParam !== "all") {
      const topic = HUB_TOPICS.find((t) => t.categories.includes(catParam));
      if (topic) setSelectedTopicId(topic.id);
    }
  }, []);

  // Ctrl+K / Cmd+K shortcut to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSelectedGuideId(null);
        window.setTimeout(() => searchRef.current?.focus(), 20);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const allQaItems = useMemo(() => getAllWikiQaItems(lang), [lang]);

  const query = searchQuery.trim().toLowerCase();

  const matchingGuides = useMemo(() => {
    if (!query) return [];
    return TUTORIAL_ITEMS.filter((item) => {
      const title = tr(item.title, lang).toLowerCase();
      const summary = tr(item.summary, lang).toLowerCase();
      const stepsText = (item.steps?.[lang] ?? item.steps?.en ?? []).join(" ").toLowerCase();
      const sectionsText = getSectionsSearchText(item.sections?.[lang] ?? item.sections?.en);
      return (
        title.includes(query) ||
        summary.includes(query) ||
        stepsText.includes(query) ||
        sectionsText.includes(query)
      );
    });
  }, [query, lang]);

  const matchingQa = useMemo(() => {
    if (!query) return [];
    return allQaItems
      .filter(
        (qa) =>
          qa.q.toLowerCase().includes(query) ||
          qa.a.toLowerCase().includes(query) ||
          qa.guideTitle.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [allQaItems, query]);

  const activeTopic = useMemo(
    () => (selectedTopicId ? HUB_TOPICS.find((t) => t.id === selectedTopicId) ?? null : null),
    [selectedTopicId]
  );

  const topicItems = useMemo(() => {
    if (!activeTopic) return [];
    return TUTORIAL_ITEMS.filter((i) => activeTopic.categories.includes(i.category));
  }, [activeTopic]);

  const activeGuide = useMemo(
    () => (selectedGuideId ? TUTORIAL_ITEMS.find((i) => i.id === selectedGuideId) ?? null : null),
    [selectedGuideId]
  );

  const featuredGuides = useMemo(
    () =>
      FEATURED_IDS.map((id) => TUTORIAL_ITEMS.find((i) => i.id === id)).filter(
        (item): item is TutorialItem => Boolean(item)
      ),
    []
  );

  const activeIndex = activeGuide
    ? TUTORIAL_ITEMS.findIndex((item) => item.id === activeGuide.id)
    : -1;
  const prevGuide = activeIndex > 0 ? TUTORIAL_ITEMS[activeIndex - 1] : null;
  const nextGuide =
    activeIndex >= 0 && activeIndex < TUTORIAL_ITEMS.length - 1
      ? TUTORIAL_ITEMS[activeIndex + 1]
      : null;

  const activeSections = activeGuide
    ? (activeGuide.sections?.[lang] ?? activeGuide.sections?.en ?? null)
    : null;
  const activeSteps = activeGuide
    ? (activeGuide.steps?.[lang] ?? activeGuide.steps?.en ?? [])
    : [];

  const openGuide = (id: string, sectionId?: string) => {
    const found = TUTORIAL_ITEMS.find((i) => i.id === id);
    if (!found) return;
    setSelectedGuideId(found.id);
    setSelectedTopicId(findTopicForItem(found).id);
    setSearchQuery("");
    if (typeof window !== "undefined") {
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(`wiki-sec-${sectionId}`)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const openTopic = (topicId: HubTopicId) => {
    setSelectedTopicId(topicId);
    setSelectedGuideId(null);
    setSearchQuery("");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goHomeHub = () => {
    setSelectedGuideId(null);
    setSelectedTopicId(null);
    setSearchQuery("");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      {!activeGuide && (
        <SubpageHero title={hub.heroTitle} subtitle={hub.heroSub}>
          <div className="mx-auto flex max-w-[540px] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-[var(--text-primary)] shadow-[0_12px_30px_rgba(16,32,74,0.1)] focus-within:ring-2 focus-within:ring-[#1557E6]/35 dark:shadow-none dark:focus-within:ring-[#FFD24A]/35">
            <Search className="h-4.5 w-4.5 shrink-0 text-[var(--text-muted)]" strokeWidth={2.3} />
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={hub.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="tap inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--tint-soft)] px-2.5 py-1 text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
                <span>{hub.clear}</span>
              </button>
            ) : (
              <kbd className="hidden rounded-full border border-[var(--band-border)] bg-[var(--tint-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-muted)] sm:inline-flex">
                Ctrl K
              </kbd>
            )}
          </div>
        </SubpageHero>
      )}

      <main
        className={`mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 ${
          activeGuide ? "pt-24 sm:pt-28" : "pt-4 sm:pt-6"
        }`}
      >
        {activeGuide ? (
          <div className="mx-auto max-w-[760px] pt-2">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={goHomeHub}
                  className="tap inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--tint-soft)] px-4 py-1.5 text-[13.5px] font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--tint)]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={2.3} />
                  <span>{hub.allTopics}</span>
                </button>
                {activeTopic && (
                  <button
                    type="button"
                    onClick={() => openTopic(activeTopic.id)}
                    className="tap inline-flex cursor-pointer items-center rounded-full px-3 py-1.5 text-[13.5px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    / {hub.topics[activeTopic.id].title}
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={goHomeHub}
                className="tap inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3 py-1 text-[12.5px] font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>{ui.searchPlaceholder.split(",")[0]}</span>
              </button>
            </div>

            <article className="space-y-8">
              <header>
                <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]">
                  <span className="font-bold text-[#1557E6] dark:text-[#FFD24A]">
                    {ui.categories[activeGuide.category]}
                  </span>
                  <TierPill tier={activeGuide.tier} hub={hub} />
                  <span>·</span>
                  <span className="font-mono text-[12.5px]">{activeGuide.updatedAt}</span>
                </div>
                <h1 className="font-display mt-3.5 text-[30px] font-bold leading-[1.1] tracking-tight sm:text-[40px]">
                  {tr(activeGuide.title, lang)}
                </h1>
                <p className="mt-3.5 text-[16.5px] leading-[1.68] text-[var(--text-secondary)]">
                  {tr(activeGuide.summary, lang)}
                </p>
              </header>

              {activeSections && activeSections.length >= 3 && (
                <div className="flex flex-wrap items-center gap-2 border-y border-[var(--band-border)] py-4">
                  <span className="mr-1 text-[12px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {hub.onThisPage}
                  </span>
                  {activeSections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#wiki-sec-${sec.id}`}
                      className="rounded-full bg-[var(--tint-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--tint)]"
                    >
                      {sec.title}
                    </a>
                  ))}
                </div>
              )}

              {activeSections ? (
                <div className="space-y-10">
                  {activeSections.map((sec) => (
                    <section key={sec.id} id={`wiki-sec-${sec.id}`} className="scroll-mt-24 space-y-4">
                      <h2 className="font-display text-[22px] font-bold leading-snug sm:text-[25px]">
                        {sec.title}
                      </h2>
                      <div className="space-y-4">
                        {sec.blocks.map((block, bIdx) => (
                          <WikiBlockView key={bIdx} block={block} hub={hub} />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 border-t border-[var(--band-border)] pt-6">
                  <ol className="divide-y divide-[var(--band-border)]">
                    {activeSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-4 py-4 first:pt-1">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--tint-soft)] text-[13px] font-extrabold tabular-nums text-[#1557E6] dark:text-[#FFD24A]">
                          {i + 1}
                        </span>
                        <p className="pt-0.5 text-[16px] leading-[1.7] text-[var(--text-primary)]">
                          <RichInline text={step} />
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Prev / Next Navigation */}
              <div className="grid gap-3 border-t border-[var(--band-border)] pt-8 sm:grid-cols-2">
                {prevGuide ? (
                  <button
                    type="button"
                    onClick={() => openGuide(prevGuide.id)}
                    className="group tap cursor-pointer rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)] p-4 text-left transition-colors hover:border-[var(--border-strong)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--text-muted)]">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      {hub.prev}
                    </span>
                    <span className="mt-1.5 block text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                      {tr(prevGuide.title, lang)}
                    </span>
                  </button>
                ) : (
                  <div />
                )}
                {nextGuide ? (
                  <button
                    type="button"
                    onClick={() => openGuide(nextGuide.id)}
                    className="group tap cursor-pointer rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)] p-4 text-right transition-colors hover:border-[var(--border-strong)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--text-muted)]">
                      {hub.next}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1.5 block text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                      {tr(nextGuide.title, lang)}
                    </span>
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </article>
          </div>
        ) : (
          <>

            {/* LIVE SEARCH RESULTS */}
            {query ? (
              <section className="mx-auto mt-10 max-w-[820px] space-y-10">
                {matchingGuides.length === 0 && matchingQa.length === 0 ? (
                  <div className="rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] px-6 py-14 text-center">
                    <h2 className="font-display text-[22px] font-bold">
                      {hub.noResultsTitle}
                    </h2>
                    <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
                      {hub.noResultsSub}
                    </p>
                  </div>
                ) : (
                  <>
                    {matchingGuides.length > 0 && (
                      <div>
                        <h2 className="font-display mb-3 text-[20px] font-bold">
                          {hub.searchResults}{" "}
                          <span className="text-[var(--text-muted)]">({matchingGuides.length})</span>
                        </h2>
                        <div className="divide-y divide-[var(--band-border)] border-t border-[var(--band-border)]">
                          {matchingGuides.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => openGuide(item.id)}
                              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-opacity hover:opacity-80"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[16px] font-bold text-[var(--text-primary)]">
                                    {tr(item.title, lang)}
                                  </span>
                                  <TierPill tier={item.tier} hub={hub} />
                                </div>
                                <p className="mt-1 line-clamp-2 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                                  {tr(item.summary, lang)}
                                </p>
                              </div>
                              <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--text-primary)]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchingQa.length > 0 && (
                      <div>
                        <h2 className="font-display mb-3 text-[20px] font-bold">
                          {hub.qaResults}{" "}
                          <span className="text-[var(--text-muted)]">({matchingQa.length})</span>
                        </h2>
                        <div className="divide-y divide-[var(--band-border)] overflow-hidden rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)]">
                          {matchingQa.map((qa) => (
                            <details key={qa.id} className="group">
                              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-bold marker:hidden">
                                <span>{qa.q}</span>
                                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
                              </summary>
                              <div className="px-5 pb-5">
                                <p className="text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
                                  <RichInline text={qa.a} />
                                </p>
                                <button
                                  type="button"
                                  onClick={() => openGuide(qa.guideId, qa.sectionId)}
                                  className="tap mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--tint-soft)] px-3.5 py-1.5 text-[12.5px] font-bold text-[var(--text-primary)] hover:bg-[var(--tint)]"
                                >
                                  <span>{hub.readGuide}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </details>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </section>
            ) : activeTopic ? (
              /* VIEW 2: TOPIC GUIDE LIST */
              <section className="mx-auto mt-10 max-w-[820px]">
                <button
                  type="button"
                  onClick={goHomeHub}
                  className="tap mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--tint-soft)] px-4 py-1.5 text-[13.5px] font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--tint)]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={2.3} />
                  <span>{hub.allTopics}</span>
                </button>

                <div className="flex items-start gap-4 pb-6">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${activeTopic.accentBg} ${activeTopic.accentInk}`}
                  >
                    <activeTopic.icon className="h-6 w-6" strokeWidth={2.1} />
                  </div>
                  <div>
                    <h2 className="font-display text-[28px] font-bold leading-tight sm:text-[32px]">
                      {hub.topics[activeTopic.id].title}
                    </h2>
                    <p className="mt-1.5 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                      {hub.topics[activeTopic.id].desc}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[var(--band-border)] border-y border-[var(--band-border)]">
                  {topicItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openGuide(item.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-opacity hover:opacity-80"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[17px] font-bold leading-snug text-[var(--text-primary)]">
                            {tr(item.title, lang)}
                          </span>
                          <TierPill tier={item.tier} hub={hub} />
                          <span className="font-mono text-[12px] font-medium text-[var(--text-muted)]">
                            {item.updatedAt}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                          {tr(item.summary, lang)}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--text-primary)]" />
                    </button>
                  ))}
                </div>
              </section>
            ) : (
              /* VIEW 1: BENTO HUB (3x2 Topic Cards + Popular Links) */
              <>
                <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {HUB_TOPICS.map((topic) => {
                    const count = TUTORIAL_ITEMS.filter((i) =>
                      topic.categories.includes(i.category)
                    ).length;
                    const IconComp = topic.icon;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => openTopic(topic.id)}
                        className="group flex cursor-pointer flex-col items-start rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                      >
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${topic.accentBg} ${topic.accentInk}`}
                        >
                          <IconComp className="h-5 w-5" strokeWidth={2.2} />
                        </div>
                        <h2 className="font-display mt-5 text-[21px] font-bold leading-snug text-[var(--text-primary)]">
                          {hub.topics[topic.id].title}
                        </h2>
                        <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[var(--text-secondary)]">
                          {hub.topics[topic.id].desc}
                        </p>
                        <div className="mt-auto flex w-full items-center justify-between pt-6 text-[13px] font-bold text-[var(--text-muted)]">
                          <span className="tabular-nums">
                            {count} {hub.guidesUnit}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[var(--text-primary)] transition-transform group-hover:translate-x-1" />
                        </div>
                      </button>
                    );
                  })}
                </section>

                {/* Popular Guides List */}
                <section className="mt-12 border-t border-[var(--band-border)] pt-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-[22px] font-bold sm:text-[24px]">
                      {hub.popularTitle}
                    </h2>
                    <span className="text-[13.5px] font-medium text-[var(--text-muted)]">
                      {hub.popularHint}
                    </span>
                  </div>
                  <div className="mt-4 divide-y divide-[var(--band-border)]">
                    {featuredGuides.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openGuide(item.id)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-opacity hover:opacity-75"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[16px] font-semibold text-[var(--text-primary)]">
                            {tr(item.title, lang)}
                          </span>
                          <TierPill tier={item.tier} hub={hub} />
                        </div>
                        <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--text-primary)]" />
                      </button>
                    ))}
                  </div>
                </section>
              </>
            )}
          </>
        )}

        {/* BOTTOM HELP CTA CARD (Matches Landing Page) */}
        <section className={`mx-auto mt-14 max-w-[1160px] sm:mt-16 ${activeGuide ? "" : ""}`}>
          <div className="hero-wizzly-yellow relative overflow-hidden rounded-[28px] border border-[var(--band-border)] p-8 text-center sm:p-11 dark:bg-[#111115]">
            <div className="hero-pixel-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-[26px] font-bold sm:text-[34px]">
                {hub.ctaTitle}
              </h2>
              <p className="mx-auto mt-2.5 max-w-[500px] text-[15.5px] leading-[1.58] opacity-80">
                {hub.ctaSub}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/bug-report/"
                  className="tap inline-flex h-12 items-center gap-2 rounded-full bg-[#10204A] px-6 text-[14.5px] font-bold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-[#09090B]"
                >
                  <Bug className="h-4 w-4" strokeWidth={2.2} />
                  <span>{hub.ctaBug}</span>
                </Link>
                <Link
                  href="/#download"
                  className="tap inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-[14.5px] font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--tint-soft)]"
                >
                  <span>{hub.ctaDownload}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
