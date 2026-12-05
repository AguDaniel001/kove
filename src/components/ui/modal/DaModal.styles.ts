/**
 * DaModal.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the dialog primitive.
 * ─────────────────────────────────────────────────────────────
 */

import type { ModalSize } from "./DaModal.types";

export const modalOverlayStyles = [
  "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs",
  "flex items-center justify-center p-4",
].join(" ");

export const modalPanelStyles = [
  "relative w-full bg-surface rounded-2xl border border-border",
  "shadow-2xl p-6 sm:p-7 text-text-primary",
  "max-h-[calc(100dvh-2rem)] overflow-y-auto",
  "animate-in fade-in zoom-in-95 duration-150",
].join(" ");

export const modalSizeStyles: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

export const modalCloseStyles = [
  "absolute top-4 right-4 p-1.5 rounded-lg cursor-pointer",
  "text-text-muted hover:text-text-secondary hover:bg-neutral-100",
  "transition-colors",
].join(" ");
