import type { Lang, LocalizedString } from "@/lib/i18n";

export type TutorialLang = Lang;

export type TutorialCategory =
  | "all"
  | "getting-started"
  | "dock"
  | "notch"
  | "spotlight"
  | "widgets"
  | "pro"
  | "troubleshooting";

export type DocTier = "free" | "pro" | "mixed";

export type WikiBlock =
  | { type: "paragraph"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "bullets"; items: string[] }
  | { type: "callout"; tone?: "info" | "tip" | "warning"; title?: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "code"; caption?: string; content: string }
  | { type: "qa"; items: Array<{ q: string; a: string }> };

export interface WikiSection {
  id: string;
  title: string;
  blocks: WikiBlock[];
}

export type LocalizedSections = {
  en: WikiSection[];
  id: WikiSection[];
} & Partial<Record<Lang, WikiSection[]>>;

export type LocalizedSteps = {
  en: string[];
  id: string[];
} & Partial<Record<Lang, string[]>>;

export interface TutorialItem {
  id: string;
  slug: string;
  category: Exclude<TutorialCategory, "all">;
  tier: DocTier;
  updatedAt: string;
  title: LocalizedString;
  summary: LocalizedString;
  sections?: LocalizedSections;
  steps?: LocalizedSteps;
}
