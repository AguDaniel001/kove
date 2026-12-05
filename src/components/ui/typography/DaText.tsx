/**
 * DaText.tsx
 * ─────────────────────────────────────────────────────────────
 * Named typography variants for product code.
 *
 * Usage
 * ─────
 *   <DaText>Body copy</DaText>
 *   <DaText variant="headlineLg" tag="h1">Create account</DaText>
 *   <DaText variant="caption" tag="span">Secure session</DaText>
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { DaTypoVariants, type TypoVariant, type TypoVariantDef } from "./DaTypoVariants";
import DaTypography, {
  type Tag,
  type TextColor,
  type TextLeading,
  type TextTracking,
  type TextWeight,
} from "./DaTypography";

type DaTextProps = {
  variant?: TypoVariant;
  tag?: Tag;
  color?: TextColor;
  weight?: TextWeight;
  leading?: TextLeading;
  tracking?: TextTracking;
  uppercase?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<
  React.ComponentPropsWithoutRef<typeof DaTypography>,
  "size" | "weight" | "leading" | "font" | "tag" | "tracking" | "uppercase" | "color"
>;

export default function DaText({
  variant = "bodyMd",
  tag,
  color,
  weight,
  tracking,
  uppercase,
  leading,
  className,
  children,
  ...props
}: DaTextProps) {
  const v: TypoVariantDef = DaTypoVariants[variant] ?? DaTypoVariants.bodyMd;

  return (
    <DaTypography
      tag={tag ?? v.tag}
      size={v.size}
      weight={weight ?? v.weight}
      leading={leading ?? v.leading}
      font={v.font}
      color={color ?? v.color}
      tracking={tracking ?? v.tracking ?? "inherit"}
      uppercase={uppercase ?? v.uppercase ?? false}
      italic={v.italic ?? false}
      className={[v.className, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </DaTypography>
  );
}
