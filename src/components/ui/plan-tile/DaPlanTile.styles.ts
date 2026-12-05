/**
 * DaPlanTile.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the selectable membership tile.
 *
 *   md → plan banner on auth screens (10px copy)
 *   sm → sidebar membership card (11px title / 9px copy)
 * ─────────────────────────────────────────────────────────────
 */

import type { PlanTileSize } from "./DaPlanTile.types";

export const planTileSizeStyles: Record<PlanTileSize, string> = {
  md: "p-2.5 rounded-xl border",
  sm: "p-2.5 rounded-lg border",
};

export const planTileStateStyles = {
  md: {
    free: {
      selected: "bg-surface border-primary ring-2 ring-primary/20 shadow-xs",
      idle: "bg-surface/70 border-border hover:border-neutral-300",
    },
    pro: {
      selected:
        "bg-gradient-to-br from-white to-amber-50/60 border-amber-400 ring-2 ring-amber-300/40 shadow-xs",
      idle: "bg-surface/70 border-amber-200/80 hover:border-amber-300",
    },
  },
  sm: {
    free: {
      selected: "bg-surface border-primary ring-2 ring-primary/20 shadow-2xs",
      idle: "bg-surface/70 border-neutral-200 hover:border-neutral-300",
    },
    pro: {
      selected:
        "bg-gradient-to-br from-white to-amber-50/60 border-amber-400 ring-2 ring-amber-300/40 shadow-2xs",
      idle: "bg-surface/70 border-neutral-200 hover:border-amber-300",
    },
  },
} as const;

export const planTileHeaderStyles: Record<PlanTileSize, string> = {
  md: "flex items-center justify-between font-bold text-text-primary text-[10px]",
  sm: "flex items-center justify-between font-bold text-text-primary text-[11px]",
};

export const planTileNameStyles = "flex items-center gap-1.5";

export const planRadioBaseStyles =
  "w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0";

export const planRadioStyles = {
  free: {
    selected: "border-primary bg-primary text-white",
    idle: "border-neutral-300 bg-surface",
  },
  pro: {
    selected: "border-amber-500 bg-amber-500 text-white",
    idle: "border-neutral-300 bg-surface",
  },
} as const;

export const planPriceStyles = {
  free: "text-emerald-700 font-semibold",
  pro: "text-amber-800 font-bold",
} as const;

export const planFeatureListStyles: Record<PlanTileSize, string> = {
  md: "space-y-0.5 leading-tight mt-1.5 pl-4 text-[10px]",
  sm: "mt-1 pl-5 space-y-0.5 leading-tight text-[9px]",
};

export const planFeatureToneStyles = {
  md: {
    free: "text-neutral-500",
    pro: "text-neutral-700",
  },
  sm: {
    free: "text-neutral-500",
    pro: "text-neutral-600",
  },
} as const;
