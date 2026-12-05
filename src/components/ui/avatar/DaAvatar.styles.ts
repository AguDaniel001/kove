/**
 * DaAvatar.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for DaAvatar.
 * Consumed by DaAvatar — never imported directly in product code.
 * ─────────────────────────────────────────────────────────────
 */

import type { AvatarSize } from "./DaAvatar.types";

export const avatarBaseStyles = [
  "inline-flex shrink-0 items-center justify-center",
  "overflow-hidden rounded-full",
  "bg-primary-muted text-primary",
  "font-semibold uppercase leading-none select-none",
].join(" ");

export const avatarRingStyles = "border border-border";

export const avatarSizeStyles: Record<AvatarSize, string> = {
  xs: "h-6 w-6 text-[9px]",
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-lg",
};

export const avatarIconSizes: Record<AvatarSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
};
