"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/home/motion";

/** Icons from the app's own pack. */
const DOCK_APPS = [
  ["start-windows", "Start"],
  ["explorer", "File Explorer"],
  ["chrome", "Google Chrome"],
  ["vscode", "Visual Studio Code"],
  ["spotify", "Spotify"],
  ["telegram", "Telegram"],
  ["terminal", "Terminal"],
  ["downloads", "Downloads"],
  ["trash-empty", "Recycle Bin"],
];

const LAST = DOCK_APPS.length - 1;
const SWEEP_MS = 7200;

/** Where the demo cursor is, from the first icon to the last and back, or null while it rests. */
function sweepPosition(now: number): number | null {
  const progress = (now % SWEEP_MS) / SWEEP_MS / 0.84;
  if (progress > 1) return null;
  const way = progress < 0.5 ? progress * 2 : 2 - progress * 2;
  return way * way * (3 - 2 * way) * LAST;
}

/**
 * A Dock whose icons grow near the pointer. `--i` sets the icon size. With `demo`,
 * a drawn cursor shows the effect until the visitor tries it.
 */
export function HomeDock({ demo, className = "" }: { demo?: boolean; className?: string }) {
  const dockRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock || prefersReducedMotion()) return;
    const icons = [...dock.querySelectorAll("img")];
    let pointer: number | null = null;
    let position = LAST / 2;
    let power = 0;
    let restUntil = 0;
    let visible = false;
    let frame = 0;

    const draw = (now: number) => {
      frame = 0;
      const swept = demo && pointer === null && now > restUntil ? sweepPosition(now) : null;
      const target = pointer ?? swept;
      if (target !== null) position += (target - position) * (pointer === null ? 0.2 : 0.3);
      power += ((target === null ? 0 : 1) - power) * 0.14;
      if (target === null && power < 0.002) power = 0;

      icons.forEach((icon, index) => {
        const near = Math.exp(-((index - position) ** 2) / 1.9);
        icon.style.setProperty("--k", (1 + 0.62 * power * near).toFixed(3));
      });
      if (cursorRef.current) {
        cursorRef.current.style.left = `${((position + 0.5) / icons.length) * 100}%`;
        cursorRef.current.style.opacity = pointer === null ? power.toFixed(2) : "0";
      }
      if (visible && (demo || power > 0)) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const box = dock.getBoundingClientRect();
      pointer = ((event.clientX - box.left) / box.width) * icons.length - 0.5;
      wake();
    };
    const leave = () => {
      pointer = null;
      restUntil = performance.now() + 1200;
      wake();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (demo) wake();
    });

    observer.observe(dock);
    dock.addEventListener("pointermove", move);
    dock.addEventListener("pointerleave", leave);
    dock.addEventListener("pointercancel", leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      dock.removeEventListener("pointermove", move);
      dock.removeEventListener("pointerleave", leave);
      dock.removeEventListener("pointercancel", leave);
    };
  }, [demo]);

  return (
    <div
      ref={dockRef}
      className={`flex items-end gap-[clamp(3px,0.7vw,9px)] rounded-[calc(var(--i)*0.4)] p-[calc(var(--i)*0.14)] ${className}`}
    >
      {DOCK_APPS.map(([icon, name], index) => (
        <img
          key={icon}
          src={`/images/app/icons/${icon}.webp`}
          alt={name}
          width={160}
          height={160}
          draggable={false}
          className="icon-in h-[calc(var(--i)*var(--k,1))] w-[calc(var(--i)*var(--k,1))] max-w-none flex-none select-none"
          style={{ animationDelay: `${600 + index * 55}ms` }}
        />
      ))}
      {demo && (
        <svg
          ref={cursorRef}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[46%] h-8 w-8 opacity-0"
        >
          <path
            d="M5 3l14 8.2-6.2 1.5L9.4 19z"
            fill="#fff"
            stroke="#10204a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
