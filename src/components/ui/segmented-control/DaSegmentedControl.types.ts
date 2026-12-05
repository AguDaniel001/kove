/**
 * DaSegmentedControl.types.ts
 * ─────────────────────────────────────────────────────────────
 * Types for the segmented (two-up) switcher.
 * ─────────────────────────────────────────────────────────────
 */

export interface DaSegmentedOption<T extends string = string> {
  value: T;
  label: string;
}

export interface DaSegmentedControlProps<T extends string = string> {
  options: DaSegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name for the button group. */
  ariaLabel?: string;
  className?: string;
}
