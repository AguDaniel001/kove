/**
 * DaSegmentedControl.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the segmented switcher.
 *
 * A recessed track with a raised active chip for
 * the active option — the same treatment used for the login
 * Phone / Email method switch.
 * ─────────────────────────────────────────────────────────────
 */

export const segmentedRootStyles = "flex bg-surface-subtle p-1 rounded-lg text-xs";

export const segmentedItemStyles = [
  "flex-1 py-1.5 rounded-md font-semibold",
  "transition-all cursor-pointer",
].join(" ");

export const segmentedItemStateStyles = {
  active: "bg-switch-active text-primary shadow-2xs",
  idle: "text-neutral-500 hover:text-neutral-800",
} as const;
