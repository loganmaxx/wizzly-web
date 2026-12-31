import React from "react";

/** The Wizzly wallpaper (1672 × 941). The cat blinks, and smiles while a `.cat` parent is hovered. */
export function Mascot({ alt = "", lazy }: { alt?: string; lazy?: boolean }) {
  const id = lazy ? "cat-lid-download" : "cat-lid-hero";
  return (
    <>
      <img
        src="/images/app/wallpaper.webp"
        alt={alt}
        width={1672}
        height={941}
        loading={lazy ? "lazy" : undefined}
        fetchPriority={lazy ? undefined : "high"}
        className="block h-auto w-full max-w-none"
      />
      <svg viewBox="0 0 1672 941" aria-hidden="true" className="cat-lids absolute inset-0 h-full w-full opacity-0">
        <radialGradient id={id}>
          <stop offset="0.72" stopColor="#212948" />
          <stop offset="1" stopColor="#212948" stopOpacity="0" />
        </radialGradient>
        <ellipse cx="1043" cy="530" rx="31" ry="43" fill={`url(#${id})`} />
        <ellipse cx="1128" cy="513" rx="33" ry="43" fill={`url(#${id})`} />
        <path
          d="M1023 538q21-26 41 0M1108 522q21-26 41 0"
          fill="none"
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}
