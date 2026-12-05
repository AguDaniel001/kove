/**
 * DaTypography.tsx
 * ─────────────────────────────────────────────────────────────
 * Low-level typography primitive.
 * Prefer DaText (named variants) in product code.
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";

export const textStyles = {
  size: {
    inherit: "text-inherit",
    "3xs": "text-[10px]",
    "2xs": "text-[11px]",
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
    "4xl": "text-4xl",
    "5xl": "text-5xl",
    "6xl": "text-6xl",
  },

  weight: {
    inherit: "font-[inherit]",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
    extrabold: "font-extrabold",
  },

  color: {
    inherit: "",
    primary: "text-text-primary",
    secondary: "text-text-secondary",
    tertiary: "text-text-tertiary",
    muted: "text-text-muted",
    soft: "text-text-soft",
    brand: "text-primary",
    accent: "text-text-accent",
    inverse: "text-text-inverse",
    link: "text-primary hover:underline",
    white: "text-white",
    danger: "text-red-600",
    success: "text-emerald-700",
    warning: "text-amber-600",
    strong: "text-neutral-800",
  },

  font: {
    inherit: "",
    sans: "font-sans",
    mono: "font-mono",
  },

  leading: {
    inherit: "leading-[inherit]",
    none: "leading-none",
    tight: "leading-[1.2]",
    snug: "leading-[1.4]",
    normal: "leading-normal",
    relaxed: "leading-relaxed",
    loose: "leading-loose",
  },

  tracking: {
    inherit: "",
    tight: "tracking-tight",
    normal: "tracking-normal",
    wide: "tracking-wide",
    wider: "tracking-wider",
    widest: "tracking-widest",
  },
} as const;

export type Tag = React.ElementType;
export type TextSize = keyof typeof textStyles.size;
export type TextWeight = keyof typeof textStyles.weight;
export type TextColor = keyof typeof textStyles.color;
export type TextFont = keyof typeof textStyles.font;
export type TextLeading = keyof typeof textStyles.leading;
export type TextTracking = keyof typeof textStyles.tracking;

export type DaTypographyProps<T extends Tag = "p"> = {
  tag?: T;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  font?: TextFont;
  leading?: TextLeading;
  tracking?: TextTracking;
  italic?: boolean;
  uppercase?: boolean;
  align?: "left" | "center" | "right" | "justify";
  truncate?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<
  React.ComponentPropsWithoutRef<T>,
  | "tag"
  | "size"
  | "weight"
  | "color"
  | "font"
  | "leading"
  | "tracking"
  | "italic"
  | "uppercase"
  | "align"
  | "truncate"
  | "className"
  | "children"
>;

export default function DaTypography<T extends Tag = "p">({
  tag,
  size = "xs",
  weight = "normal",
  color = "primary",
  font = "sans",
  leading = "normal",
  tracking = "inherit",
  italic = false,
  uppercase = false,
  align = "left",
  truncate = false,
  className,
  children,
  ...props
}: DaTypographyProps<T>) {
  const Tag = tag ?? "p";

  return (
    <Tag
      className={cn(
        textStyles.size[size],
        textStyles.weight[weight],
        textStyles.color[color],
        textStyles.font[font],
        textStyles.leading[leading],
        textStyles.tracking[tracking],
        italic && "italic",
        uppercase && "uppercase",
        truncate && "truncate",
        align === "center" && "text-center",
        align === "right" && "text-right",
        align === "justify" && "text-justify",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
