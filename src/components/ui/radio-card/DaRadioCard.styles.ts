/**
 * DaRadioCard.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the compact radio tile.
 * ─────────────────────────────────────────────────────────────
 */

export const radioCardStyles =
  "p-2.5 rounded-xl border text-left cursor-pointer transition-all";

export const radioCardStateStyles = {
  selected:
    "border-primary bg-primary-muted/60 text-primary font-semibold",
  idle: "border-border hover:bg-neutral-50 text-neutral-600",
} as const;

export const radioCardHeaderStyles =
  "flex items-center gap-1.5 text-xs font-bold";

export const radioCardSubtitleStyles =
  "text-[10px] text-neutral-500 block mt-0.5 font-normal";
