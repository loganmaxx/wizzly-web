"use client";

import { useCallback, useState } from "react";

/** Copies a text to the clipboard. `copied` is true for a moment after it worked. */
export function useCopied(text: string) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {
        // The browser refused; the text stays visible for copying by hand.
      });
  }, [text]);

  return { copied, copy };
}
