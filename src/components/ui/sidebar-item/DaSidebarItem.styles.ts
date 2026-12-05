/**
 * DaSidebarItem.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the sidebar navigation row.
 * ─────────────────────────────────────────────────────────────
 */

import type { SidebarItemSize } from "./DaSidebarItem.types";

export const sidebarItemBaseStyles =
  "w-full flex items-center text-left transition-colors cursor-pointer";

export const sidebarItemSizeStyles: Record<SidebarItemSize, string> = {
  md: "gap-3 px-3 py-2 text-sm font-medium rounded-lg",
  sm: "gap-2 px-3 py-2 text-xs rounded-md",
};

export const sidebarItemStateStyles = {
  neutral: "bg-surface-subtle text-text-primary font-semibold",
  brand: "bg-primary-muted text-primary font-semibold",
  workspace: "bg-primary-muted text-primary font-semibold",
  idle: "text-neutral-600 hover:text-text-primary hover:bg-notice",
} as const;

export const sidebarItemIconToneStyles = {
  neutral: "text-neutral-500",
  brand: "text-primary",
} as const;

export const sidebarItemTrailingStyles = "ml-auto flex items-center";
