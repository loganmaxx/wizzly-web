import React from "react";
import { WIZZLY_META } from "@/data/wizzlyData";

interface WizzlyLogoProps {
  heightClass?: string;
  className?: string;
  forceDark?: boolean;
}

/**
 * Renders the official Wizzly horizontal logo, automatically adapting between
 * light and dark themes using CSS classes so there is no hydration flicker.
 */
export function WizzlyLogo({
  heightClass = "h-7",
  className = "",
  forceDark = false,
}: WizzlyLogoProps) {
  if (forceDark) {
    return (
      <img
        src="/images/wizzly-logo-dark.png"
        alt="Wizzly"
        width={236}
        height={80}
        className={`${heightClass} w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/images/wizzly-logo-light.png"
        alt="Wizzly"
        width={236}
        height={80}
        className={`${heightClass} w-auto object-contain select-none dark:hidden`}
      />
      <img
        src="/images/wizzly-logo-dark.png"
        alt="Wizzly"
        width={236}
        height={80}
        className={`hidden ${heightClass} w-auto object-contain select-none dark:block`}
      />
    </span>
  );
}

interface WizzlyIconProps {
  sizeClass?: string;
  className?: string;
  alt?: string;
}

/**
 * Renders the transparent squircle Wizzly app icon.
 */
export function WizzlyIcon({
  sizeClass = "h-8 w-8",
  className = "",
  alt = "Wizzly",
}: WizzlyIconProps) {
  return (
    <img
      src={`/images/wizzly-icon.png?v=${WIZZLY_META.version}`}
      alt={alt}
      width={64}
      height={64}
      className={`${sizeClass} object-contain select-none ${className}`}
    />
  );
}
