/**
 * DaPlanBadge.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the Free / Pro membership pill.
 * ─────────────────────────────────────────────────────────────
 */

import type { PlanBadgeSize } from "./DaPlanBadge.types";

export const planBadgeSizeStyles: Record<PlanBadgeSize, string> = {
  xs: "text-[9px] px-1.5 py-0.5 rounded-full border",
  sm: "text-[10px] px-1.5 py-0.5 rounded",
  md: "text-[10px] px-2 py-0.5 rounded-full border",
};

export const planBadgeToneStyles = {
  free: {
    bordered: "bg-primary-muted text-primary border-emerald-200",
    plain: "bg-primary-muted text-primary",
  },
  pro: "bg-amber-100 text-amber-800 border border-amber-300",
} as const;
