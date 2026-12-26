"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Clock,
  Download,
  FileText,
  LayoutGrid,
  Monitor,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sunrise,
} from "lucide-react";

const ICON_MAP = {
  notch: Monitor,
  search: Search,
  widgets: LayoutGrid,
  pro: Sparkles,
  download: Download,
  releases: Clock,
  note: FileText,
  sliders: SlidersHorizontal,
  sunrise: Sunrise,
  clipboard: ClipboardList,
  arrow: ArrowRight,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const Component = ICON_MAP[name];
  return <Component className={className} aria-hidden="true" />;
}

/** Sections of this page and external sites use plain links; internal routes use Next Link. */
export function SmartLink({ href, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("#")) return <a href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface DockItem {
  label: string;
  icon: IconName;
  color: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** macOS-style Liquid Glass Dock with gentle proximity magnification on hover devices. */
export function Dock({
  items,
  label,
  decorative = false,
  className = "",
}: {
  items: DockItem[];
  label?: string;
  decorative?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dock = ref.current;
    if (!dock || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    const icons = () => Array.from(dock.children) as HTMLElement[];
    const grow = (event: PointerEvent) => {
      for (const icon of icons()) {
        const box = icon.getBoundingClientRect();
        const near = Math.max(0, 1 - Math.abs(event.clientX - box.left - box.width / 2) / 120);
        const size = 1 + 0.34 * near * near;
        icon.style.transform = `translateY(${-(size - 1) * 18}px) scale(${size})`;
      }
    };
    const reset = () => icons().forEach((icon) => (icon.style.transform = ""));
    dock.addEventListener("pointermove", grow);
    dock.addEventListener("pointerleave", reset);
    return () => {
      dock.removeEventListener("pointermove", grow);
      dock.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      role={decorative ? undefined : "group"}
      aria-label={label}
      aria-hidden={decorative || undefined}
      className={`inline-flex items-end gap-2 rounded-2xl border border-white/30 bg-white/20 px-3 py-2 shadow-[0_18px_40px_-14px_rgba(11,21,40,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl sm:gap-2.5 sm:px-3.5 sm:py-2.5 ${className}`}
    >
      {items.map((item) => {
        const inside = (
          <>
            <Icon name={item.icon} className="h-5 w-5 text-white sm:h-[22px] sm:w-[22px]" />
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0B1528]/95 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100">
              {item.label}
            </span>
          </>
        );
        const sharedClass =
          "group/dock relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_6px_14px_-4px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] sm:h-12 sm:w-12";
        const style = {
          backgroundColor: item.color,
          backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 62%)",
        };

        return item.href ? (
          <SmartLink
            key={item.label}
            href={item.href}
            aria-label={item.label}
            tabIndex={decorative ? -1 : undefined}
            style={style}
            className={`${sharedClass} ${item.className ?? ""}`}
          >
            {inside}
          </SmartLink>
        ) : (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            aria-label={item.label}
            tabIndex={decorative ? -1 : undefined}
            style={style}
            className={`${sharedClass} ${item.className ?? ""}`}
          >
            {inside}
          </button>
        );
      })}
    </div>
  );
}

/** Puts a Microsoft Store link where the text says {store}. */
export function WithStoreLink({ text, href }: { text: string; href: string }) {
  const [before, after = ""] = text.split("{store}");
  return (
    <span className="whitespace-nowrap">
      {before}
      <SmartLink
        href={href}
        className="font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
      >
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
