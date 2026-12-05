/**
 * DaSelect.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the custom select.
 *
 * The menu mirrors the KOVE navbar dropdown:
 *   white panel · rounded-xl · 1px border · shadow-lg ·
 *   p-1.5 · 12px items with px-2.5 / py-1.5 / rounded-lg ·
 *   selected row tinted primary-muted with a check glyph.
 * ─────────────────────────────────────────────────────────────
 */

export const selectTriggerStyles = [
  "flex-1 flex items-center gap-2 min-w-0 self-stretch",
  "bg-transparent outline-none text-left cursor-pointer",
].join(" ");

export const selectMenuStyles = [
  "absolute left-0 right-0 top-full z-50 mt-2",
  "rounded-xl border border-border bg-surface shadow-lg p-1.5",
  "max-h-60 overflow-y-auto overscroll-contain",
  "animate-in fade-in slide-in-from-top-1 duration-150",
].join(" ");

export const selectOptionStyles = [
  "w-full flex items-center justify-between gap-2",
  "px-2.5 py-1.5 rounded-lg text-xs font-medium",
  "transition-colors text-left cursor-pointer",
].join(" ");

export const selectOptionStateStyles = {
  selected: "bg-primary-muted text-primary font-semibold",
  active: "bg-neutral-100 text-text-secondary",
  idle: "text-text-secondary hover:bg-neutral-100",
} as const;
