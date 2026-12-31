"use client";

import React from "react";
import Link from "next/link";

export { prefersReducedMotion } from "@/components/home/motion";

/** Shared width and page edges of every section. */
export const SECTION = "mx-auto w-full max-w-[1200px] px-4 sm:px-8 xl:px-10";

export const TITLE = "display text-center text-[clamp(34px,4.4vw,60px)] leading-[1.04]";
export const SUBTITLE = "display text-[clamp(26px,2.6vw,36px)] leading-[1.1]";
export const LEAD = "text-center text-balance text-[18px] leading-[1.55] text-[var(--text-secondary)]";

export const BUTTON =
  "tap inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full px-7 text-[18px] font-bold leading-6";
export const BUTTON_BLUE = "bg-[#1557e6] text-white hover:bg-[#0b3faf]";
export const BUTTON_SOFT = "bg-[var(--tint-soft)] text-[var(--text-primary)] hover:bg-[var(--tint)]";
export const ACTION_PILL =
  "group tap inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--tint-soft)] px-4 text-[15px] font-semibold leading-5 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--tint)]";

/** Look of the pill-shaped `Choices`. */
export const TABS = {
  className: "flex flex-wrap justify-center gap-2",
  buttonClassName: "tap min-h-12 rounded-full px-3.5 text-[16px] font-bold leading-6 sm:px-5.5 sm:text-[17px]",
  activeClassName: "bg-[var(--text-primary)] text-[var(--bg-canvas)]",
  inactiveClassName: "bg-[var(--tint)] text-[var(--text-primary)]",
};

/** Sections of this page and external sites use plain links; internal routes use Next Link. */
export function SmartLink({ href, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("#")) return <a href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
}

/** Puts a Microsoft Store link where the text says {store}. */
export function WithStoreLink({ text, href }: { text: string; href: string }) {
  const [before, after = ""] = text.split("{store}");
  return (
    <span className="whitespace-nowrap">
      {before}
      <SmartLink href={href} className="text-link">
        Microsoft Store
      </SmartLink>
      {after}
    </span>
  );
}

/** A segmented row of buttons where exactly one is active. */
export function Choices({
  label,
  className = "",
  buttonClassName = "",
  activeClassName = "",
  inactiveClassName = "",
  options,
  value,
  onChange,
}: {
  label: string;
  className?: string;
  buttonClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  options: React.ReactNode[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className={className}>
      {options.map((option, index) => {
        const active = index === value;
        return (
          <button
            key={index}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(index)}
            className={`${buttonClassName} ${active ? activeClassName : inactiveClassName}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

/** A question or change that opens to show its text. */
export function Fold({ title, name, children }: { title: string; name?: string; children: React.ReactNode }) {
  return (
    <details name={name} className="group border-t border-[var(--border-hairline)]">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-bold leading-6 [&::-webkit-details-marker]:hidden">
        {title}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[22px] w-[22px] shrink-0 text-[var(--brand-cyan)] transition-transform group-open:rotate-180"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <p className="max-w-[42rem] pb-5 text-[17px] leading-[1.55] text-[var(--text-secondary)]">{children}</p>
    </details>
  );
}
