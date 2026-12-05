/**
 * DaInput.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for the input system.
 * Consumed by DaInputBase — never imported directly in product code.
 * ─────────────────────────────────────────────────────────────
 */

import type { InputSize, InputStatus, InputVariant } from "./DaInput.types";

export const sizeStyles: Record<
  InputSize,
  { row: string; icon: number; native: string }
> = {
  sm: {
    row: "gap-2 px-2.5 py-2 text-xs",
    icon: 14,
    native: "text-xs",
  },
  md: {
    row: "gap-2 px-3 py-2.5 text-xs",
    icon: 16,
    native: "text-xs",
  },
};

/** Numeric icon size per field size — shared by DaInput and DaSelect. */
export const iconSizeMap: Record<InputSize, number> = {
  sm: sizeStyles.sm.icon,
  md: sizeStyles.md.icon,
};

export const variantStyles: Record<InputVariant, string> = {
  filled: [
    "border-border bg-field",
    "focus-within:border-border-strong focus-within:bg-surface",
  ].join(" "),
  plain: "border-border bg-field",
  ghost: [
    "border-transparent bg-transparent",
    "focus-within:border-border-strong focus-within:bg-surface",
  ].join(" "),
};

export const statusStyles: Record<
  InputStatus,
  { border: string; text: string }
> = {
  default: { border: "", text: "text-text-muted" },
  error: { border: "border-red-400", text: "text-red-600" },
  success: { border: "border-emerald-400", text: "text-emerald-600" },
  warning: { border: "border-amber-400", text: "text-amber-600" },
};

export const shellStyles = [
  "relative flex items-center rounded-lg border",
  "transition-colors duration-150",
].join(" ");
