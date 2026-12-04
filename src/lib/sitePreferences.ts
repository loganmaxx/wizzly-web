"use client";

import { useCallback, useEffect, useState } from "react";
import { detectBrowserLang, isValidLang, type Lang } from "@/lib/i18n";

export const THEME_STORAGE_KEY = "wizzly_theme";
export const LANG_STORAGE_KEY = "wizzly_lang";

export function useSiteTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return { isDark, toggleTheme };
}

export function useSiteLang(defaultLang: Lang = "en") {
  const [lang, setLangState] = useState<Lang>(defaultLang);

  useEffect(() => {
    let resolved: Lang = defaultLang;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isValidLang(saved)) {
        resolved = saved;
      } else {
        resolved = detectBrowserLang();
      }
    } catch {
      resolved = detectBrowserLang();
    }
    setLangState(resolved);
    document.documentElement.lang = resolved;
  }, [defaultLang]);

  const setLang = useCallback((next: Lang | ((prev: Lang) => Lang)) => {
    setLangState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, resolved);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.lang = resolved;
      return resolved;
    });
  }, []);

  return { lang, setLang };
}
