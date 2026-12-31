"use client";

import React from "react";
import { SECTION } from "@/components/home/HomeParts";

const petCell = (index: number) => `${(index / 12) * 100}% 0`;

interface PetSpec {
  id: string;
  pose: number;
  other: number;
  height: number;
  delay: number;
  flip?: boolean;
  className: string;
}

const SUBPAGE_HERO_PETS: PetSpec[] = [
  { id: "egg-tl", pose: 1, other: 2, height: 44, delay: 0.15, className: "hidden lg:block left-[5%] top-6" },
  { id: "cat-bl", pose: 4, other: 3, height: 80, delay: 0.5, className: "hidden md:block left-[2%] bottom-3" },
  { id: "rabbit-tr", pose: 8, other: 7, height: 64, delay: 0.85, flip: true, className: "hidden md:block right-[4%] top-8" },
  { id: "peng-br", pose: 12, other: 11, height: 58, delay: 1.2, className: "hidden lg:block right-[8%] bottom-4" },
];

/**
 * Full-bleed Wizzly Yellow (Light) / Neutral Dark (Dark) hero band with scattered
 * animated 8-bit characters and a smooth curved bottom divider, matching HomeHero.
 */
export function SubpageHero({
  title,
  subtitle,
  children,
}: {
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="hero-wizzly-yellow relative w-full overflow-x-clip pt-28 sm:pt-32">
      <div aria-hidden="true" className="hero-pixel-dots pointer-events-none absolute inset-0" />

      <div className={`${SECTION} relative z-10 pb-14 text-center sm:pb-16`}>
        {SUBPAGE_HERO_PETS.map((pet) => (
          <span
            key={pet.id}
            aria-hidden="true"
            className={`${pet.pose === 1 ? "egg" : "pet"} pointer-events-none absolute select-none ${pet.className}`}
            style={{ animationDelay: `${pet.delay}s` }}
          >
            <img
              src="/images/app/pets.webp"
              alt=""
              className={`pet-pose block max-w-none object-cover ${pet.flip ? "-scale-x-100" : ""}`}
              style={
                {
                  width: Math.round((pet.height * 44) / 46),
                  height: pet.height,
                  objectPosition: petCell(pet.pose),
                  animationDelay: `${pet.delay}s`,
                  "--pose": petCell(pet.pose),
                  "--other": petCell(pet.other),
                } as React.CSSProperties
              }
            />
          </span>
        ))}

        <div className="relative z-10 mx-auto max-w-[640px]">
          <h1 className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-[500px] text-[16px] font-medium leading-[1.58] opacity-80 sm:text-[18px]">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>

      {/* Bottom-left & bottom-right corners curving outward (scooped sheet rising over the yellow hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 h-8 w-full rounded-t-[32px] bg-[var(--bg-canvas)] sm:h-10 sm:rounded-t-[44px] dark:border-t dark:border-[var(--band-border)]"
      />
    </section>
  );
}
