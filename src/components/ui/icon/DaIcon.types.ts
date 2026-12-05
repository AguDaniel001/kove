/**
 * DaIcon.types.ts
 * ─────────────────────────────────────────────────────────────
 * Types for the DaIcon component.
 * ─────────────────────────────────────────────────────────────
 */

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

/** Accept either a named size or a raw pixel number. */
export type IconSizeValue = IconSize | number;

export interface DaIconProps {
  /** Key from the flat ICON_MAP (e.g. "user", "alert-circle"). */
  name: string;

  /** Named size or raw pixel number. Default: "md" (16px). */
  size?: IconSizeValue;

  /** Tailwind colour class applied directly to the SVG element. */
  className?: string;

  /** Raw colour value — prefer `className` with a token class. */
  color?: string;

  /**
   * Accessible label for semantic icons.
   * Omit for decorative icons next to visible text.
   */
  label?: string;
}
