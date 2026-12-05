/**
 * DaIcon.config.ts
 * ─────────────────────────────────────────────────────────────
 * Static configuration for the DaIcon component.
 * No React imports — pure data.
 * ─────────────────────────────────────────────────────────────
 */

import type { IconSize } from "./DaIcon.types";

/** Named size → pixel map. Mirrors the form system icon scale. */
export const ICON_SIZE_MAP: Record<IconSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
};

export type IconFallbackMode = "warn" | "error" | "silent";

export const ICON_FALLBACK_MODE: IconFallbackMode = import.meta.env?.DEV
  ? "warn"
  : "silent";
