/**
 * DaButton.styles.ts
 * ─────────────────────────────────────────────────────────────
 * Static style maps for DaButton.
 * Consumed by DaButton — never imported directly in product code.
 * ─────────────────────────────────────────────────────────────
 */

export const sizeStyles = {
  none: "",
  "2xs": "gap-1 rounded-md px-2 py-1 text-[10px]",
  xs: "gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px]",
  sm: "gap-2 rounded-lg px-3 py-2 text-xs",
  md: "gap-2 rounded-lg px-4 py-2.5 text-xs",
  lg: "gap-2 rounded-lg px-5 py-3 text-sm",
} as const;

export const iconOnlySizeStyles = {
  none: "p-1.5 rounded-lg",
  "2xs": "h-6 w-6 rounded-md",
  xs: "h-7 w-7 rounded-lg",
  sm: "h-8 w-8 rounded-lg",
  md: "h-9 w-9 rounded-lg",
  lg: "h-10 w-10 rounded-lg",
} as const;

export const iconSizeMap = {
  none: 14,
  "2xs": 11,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 16,
} as const;

export const variantStyles = {
  primary: [
    "bg-cta text-cta-foreground font-semibold shadow-xs",
    "hover:bg-cta-hover",
  ].join(" "),

  secondary: [
    "border border-border bg-surface text-text-secondary font-semibold",
    "hover:bg-neutral-50",
  ].join(" "),

  brand: [
    "bg-primary text-primary-foreground font-semibold shadow-xs",
    "hover:bg-primary-hover",
  ].join(" "),

  brandSoft: [
    "border border-primary/20 bg-primary-muted text-primary font-semibold",
    "hover:bg-primary hover:text-primary-foreground",
  ].join(" "),

  muted: [
    "border border-transparent bg-neutral-100 text-neutral-800 font-semibold",
    "hover:bg-neutral-200",
  ].join(" "),

  soft: [
    "border border-transparent bg-surface text-text-secondary font-semibold shadow-2xs",
    "hover:bg-neutral-50",
  ].join(" "),

  tab: [
    "bg-transparent text-text-tertiary font-semibold",
    "hover:bg-neutral-100 hover:text-text-primary",
  ].join(" "),

  tabActive: [
    "bg-switch-active text-primary font-semibold shadow-2xs",
  ].join(" "),

  chip: [
    "border border-border-card bg-surface text-text-secondary font-medium shadow-2xs",
    "hover:bg-neutral-50 hover:text-text-primary",
  ].join(" "),

  chipActive: [
    "border border-border-soft bg-surface text-text-primary font-semibold shadow-sm",
  ].join(" "),

  danger: [
    "border border-red-200 bg-red-50 text-red-600 font-semibold",
    "hover:bg-red-100",
  ].join(" "),

  ghost: [
    "bg-transparent text-text-tertiary text-xs font-medium",
    "hover:bg-neutral-100 hover:text-text-primary",
  ].join(" "),

  link: [
    "bg-transparent text-primary text-xs font-semibold",
    "hover:underline",
  ].join(" "),

  micro: [
    "bg-surface border border-neutral-300 rounded px-2 py-1",
    "text-[10px] font-semibold text-text-secondary",
    "hover:bg-neutral-50",
  ].join(" "),

  channel: [
    "bg-surface border border-border rounded-lg px-3 py-2",
    "text-xs text-emerald-800 font-medium shadow-2xs",
    "hover:border-emerald-500 hover:bg-emerald-50/50",
  ].join(" "),

  channelNeutral: [
    "bg-surface border border-border rounded-lg px-3 py-2",
    "text-xs text-text-secondary font-medium shadow-2xs",
    "hover:border-neutral-400 hover:bg-neutral-100/50",
  ].join(" "),
} as const;

export const stateStyles = {
  disabled: "opacity-50 pointer-events-none cursor-not-allowed",
  loading: "pointer-events-none cursor-wait",
} as const;

export const baseStyles = [
  "inline-flex items-center justify-center",
  "font-medium leading-none",
  "cursor-pointer select-none whitespace-nowrap",
  "transition-colors duration-150",
].join(" ");

export type ButtonSize = keyof typeof sizeStyles;
export type ButtonVariant = keyof typeof variantStyles;
