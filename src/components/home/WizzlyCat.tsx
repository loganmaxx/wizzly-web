"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/home/HomeParts";

/** The Wizzly cat of the app icon, drawn large. Its eyes follow the mouse. */
export function WizzlyCat() {
  const eyes = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const look = (event: PointerEvent) => {
      const group = eyes.current;
      if (!group) return;
      const box = group.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top - box.height / 2;
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(1, distance / 260) / distance;
      group.setAttribute("transform", `translate(${x * 30 * reach} ${y * 20 * reach})`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg className="cat" viewBox="0 0 600 470" aria-hidden="true">
      <defs>
        <radialGradient id="cat-fur" cx=".7" cy=".12" r="1">
          <stop stopColor="#9cc6ff" />
          <stop offset=".22" stopColor="#4b8cff" />
          <stop offset=".58" stopColor="#1546ea" />
          <stop offset="1" stopColor="#061a86" />
        </radialGradient>
        <linearGradient id="cat-earL" x1=".9" y1="0" x2=".2" y2="1">
          <stop stopColor="#5b97ff" />
          <stop offset="1" stopColor="#0a2ab4" />
        </linearGradient>
        <linearGradient id="cat-earR" x1="1" y1="0" x2=".2" y2="1">
          <stop stopColor="#b4d6ff" />
          <stop offset=".5" stopColor="#3f7dff" />
          <stop offset="1" stopColor="#1240dc" />
        </linearGradient>
        <linearGradient id="cat-ear" x1=".6" y1="0" x2=".4" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#8fb4ff" />
        </linearGradient>
        <radialGradient id="cat-wrap" cx=".78" cy=".05" r="1.05">
          <stop stopColor="#a5ccff" />
          <stop offset=".25" stopColor="#4787ff" />
          <stop offset=".65" stopColor="#1442e2" />
          <stop offset="1" stopColor="#07208f" />
        </radialGradient>
        <radialGradient id="cat-hole" cx=".5" cy="1.02" r=".95">
          <stop stopColor="#0f2a86" />
          <stop offset=".45" stopColor="#050a26" />
          <stop offset="1" stopColor="#01030c" />
        </radialGradient>
        <linearGradient id="cat-rim" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".45" stopColor="#e6f3ff" />
          <stop offset="1" stopColor="#7fdcff" stopOpacity=".1" />
        </linearGradient>
        <radialGradient id="cat-halo">
          <stop stopColor="#bfe6ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#5aa8ff" stopOpacity="0" />
        </radialGradient>
        <filter id="cat-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path fill="url(#cat-earL)" d="M104 250C84 150 96 44 142 30c44-10 108 52 140 104z" />
      <path fill="url(#cat-earR)" d="M346 130c28-56 88-108 130-96 46 16 58 122 32 222z" />
      <path fill="url(#cat-ear)" d="M146 172c-8-48 0-86 14-90 18-2 50 32 68 60zM404 134c14-30 42-54 58-50 16 8 20 50 9 96z" />
      <path fill="url(#cat-fur)" d="M62 330C54 190 160 92 306 92s246 90 240 232c-2 90-90 146-242 146S66 420 62 330z" />
      <path fill="#04125e" opacity=".55" filter="url(#cat-soft)" d="M128 292c0-84 84-146 198-146s196 62 196 140-84 128-200 128-194-44-194-122z" />
      <path fill="url(#cat-hole)" d="M140 290c0-78 80-134 186-134s184 56 184 128-78 118-188 118-182-42-182-112z" />
      <path fill="none" stroke="url(#cat-rim)" strokeWidth="5" strokeLinecap="round" d="M330 99c108 10 188 78 206 178" />
      <path fill="none" stroke="#6fa8ff" strokeOpacity=".5" strokeWidth="2.500" d="M236 172c80-28 180-14 232 36" />
      <g ref={eyes}>
        <g className="lid" fill="#fff">
          <ellipse cx="292" cy="255" rx="62" ry="78" fill="url(#cat-halo)" />
          <ellipse cx="394" cy="249" rx="62" ry="78" fill="url(#cat-halo)" />
          <rect x="271" y="215" width="42" height="80" rx="21" transform="rotate(-9 292 255)" />
          <rect x="373" y="209" width="42" height="80" rx="21" transform="rotate(-9 394 249)" />
        </g>
      </g>
      <path fill="#07208f" d="M36 346c-6-30 6-52 24-60 40 44 130 64 236 60l20 124H96c-36-26-56-78-60-124z" />
      <path fill="#020a3c" opacity=".5" filter="url(#cat-soft)" d="M216 470c-8-66 40-116 126-122 84-8 146-34 188-84l-20 206z" />
      <path fill="url(#cat-wrap)" d="M226 470c-10-62 36-104 122-112 88-8 152-36 196-90 36 34 44 110 10 158-14 24-30 36-46 44z" />
      <path fill="none" stroke="url(#cat-rim)" strokeWidth="4" strokeLinecap="round" d="M250 398c24-22 58-30 98-34 88-8 150-34 192-84" />
      <path fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" d="M388 400l15 40 17-32 20 27 9-44" />
    </svg>
  );
}
