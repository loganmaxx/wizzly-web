"use client";

import { useEffect, useState } from "react";
import { WIZZLY_META } from "@/data/wizzlyData";

const CACHE_KEY = "wizzly_gh_download_stats_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

/** Real total on 2026-12-25, shown until GitHub answers. */
const LAST_KNOWN_TOTAL = 5150;

interface CachedStats {
  total: number;
  cachedAt: number;
}

interface GitHubRelease {
  assets?: Array<{ download_count?: number }>;
}

function readCache(): CachedStats | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null") as CachedStats | null;
    return typeof parsed?.total === "number" && typeof parsed.cachedAt === "number" ? parsed : null;
  } catch {
    return null;
  }
}

/** Downloads of every release on GitHub added together. */
export function useDownloadTotal(): number {
  const [total, setTotal] = useState(LAST_KNOWN_TOTAL);

  useEffect(() => {
    const cached = readCache();
    if (cached && cached.total > 0) {
      setTotal(cached.total);
      if (Date.now() - cached.cachedAt < CACHE_TTL_MS) return;
    }

    let cancelled = false;
    const repo = WIZZLY_META.githubUrl.replace("https://github.com/", "");
    fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((releases: GitHubRelease[]) => {
        const sum = releases
          .flatMap((release) => release.assets ?? [])
          .reduce((acc, asset) => acc + (asset.download_count ?? 0), 0);
        if (cancelled || sum <= 0) return;
        setTotal(sum);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ total: sum, cachedAt: Date.now() }));
        } catch {
          // Storage can be full or blocked; the number is still shown.
        }
      })
      .catch(() => {
        // Keep the last known number.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return total;
}
