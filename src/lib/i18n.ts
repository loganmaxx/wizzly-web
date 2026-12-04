export const LANG_CODES = [
  "en",
  "id",
  "ms",
  "tr",
  "zh-cn",
  "zh-hant",
  "es",
  "pt-br",
  "uk",
  "pl",
  "vi",
] as const;

export type Lang = (typeof LANG_CODES)[number];

export type LocalizedString = {
  en: string;
  id: string;
} & Partial<Record<Lang, string>>;

export interface LanguageOption {
  code: Lang;
  shortLabel: string;
  name: string;
  nativeName: string;
  localeTag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", shortLabel: "EN", name: "English", nativeName: "English", localeTag: "en-US" },
  {
    code: "id",
    shortLabel: "ID",
    name: "Indonesian",
    nativeName: "Bahasa Indonesia",
    localeTag: "id-ID",
  },
  { code: "ms", shortLabel: "MS", name: "Malay", nativeName: "Bahasa Melayu", localeTag: "ms-MY" },
  { code: "tr", shortLabel: "TR", name: "Turkish", nativeName: "Türkçe", localeTag: "tr-TR" },
  {
    code: "zh-cn",
    shortLabel: "简中",
    name: "Simplified Chinese",
    nativeName: "简体中文",
    localeTag: "zh-CN",
  },
  {
    code: "zh-hant",
    shortLabel: "繁中",
    name: "Traditional Chinese",
    nativeName: "繁體中文",
    localeTag: "zh-HK",
  },
  { code: "es", shortLabel: "ES", name: "Spanish", nativeName: "Español", localeTag: "es-ES" },
  {
    code: "pt-br",
    shortLabel: "PT",
    name: "Portuguese (Brazil)",
    nativeName: "Português (Brasil)",
    localeTag: "pt-BR",
  },
  {
    code: "uk",
    shortLabel: "UK",
    name: "Ukrainian",
    nativeName: "Українська",
    localeTag: "uk-UA",
  },
  { code: "pl", shortLabel: "PL", name: "Polish", nativeName: "Polski", localeTag: "pl-PL" },
  {
    code: "vi",
    shortLabel: "VI",
    name: "Vietnamese",
    nativeName: "Tiếng Việt",
    localeTag: "vi-VN",
  },
];

export function isValidLang(value: string | null | undefined): value is Lang {
  if (!value) return false;
  return (LANG_CODES as readonly string[]).includes(value);
}

export function getLanguageMeta(lang: Lang): LanguageOption {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

/**
 * Resolves a localized string for the active language with clean fallback to English.
 */
export function tr(text: Partial<Record<Lang, string>> | undefined, lang: Lang): string {
  if (!text) return "";
  return text[lang] || text.en || text.id || "";
}

/**
 * Detects an appropriate supported language from navigator.language on first visit.
 */
export function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const raw = (navigator.language || "").toLowerCase();
  if (!raw) return "en";
  if (raw.startsWith("id")) return "id";
  if (raw.startsWith("ms")) return "ms";
  if (raw.startsWith("tr")) return "tr";
  if (raw === "zh-tw" || raw === "zh-hk" || raw === "zh-mo" || raw.includes("hant")) {
    return "zh-hant";
  }
  if (raw.startsWith("zh")) return "zh-cn";
  if (raw.startsWith("es")) return "es";
  if (raw.startsWith("pt")) return "pt-br";
  if (raw.startsWith("uk")) return "uk";
  if (raw.startsWith("pl")) return "pl";
  if (raw.startsWith("vi")) return "vi";
  return "en";
}
