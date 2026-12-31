"use client";

import { useEffect, useState, type RefObject } from "react";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True while any part of the element is on screen. Loops pause when it is not. */
export function useOnScreen(ref: RefObject<Element | null>): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}

const SPRING = "cubic-bezier(0.25, 1.35, 0.45, 1)";

function enter(element: HTMLElement | SVGElement) {
  const { rise, pop, grow, peek } = element.dataset;
  if (rise !== undefined) {
    element.animate(
      [
        { opacity: 0, transform: "translateY(44px) scale(0.96)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 700, delay: Number(rise), easing: SPRING, fill: "backwards" },
    );
  }
  if (pop !== undefined) {
    element.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], {
      duration: 480,
      delay: Number(pop),
      easing: "cubic-bezier(0.3, 1.8, 0.5, 1)",
      fill: "backwards",
    });
  }
  if (grow !== undefined) {
    element.animate([{ transform: "scaleX(0)" }, { transform: "none" }], {
      duration: 900,
      delay: Number(grow),
      easing: SPRING,
      fill: "backwards",
    });
  }
  if (peek !== undefined) {
    element.animate([{ transform: "translateY(36%) scale(1.3)" }, { transform: "translateY(36%)" }], {
      duration: 1100,
      easing: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    });
  }
}

/**
 * Plays each entrance once, when its element first comes on screen. Elements opt
 * in with `data-rise`, `data-pop`, `data-grow` (delay in ms), or `data-peek`.
 * Nothing is hidden in the markup, so the page is complete without JavaScript.
 */
export function useEntrances(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        enter(entry.target as HTMLElement | SVGElement);
      }
    });
    root.current
      .querySelectorAll("[data-rise],[data-pop],[data-grow],[data-peek]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [root]);
}
