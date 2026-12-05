/**
 * DaSectionHeader.tsx
 * ─────────────────────────────────────────────────────────────
 * Page / stage heading block.
 *
 *   • eyebrow badge  → onboarding stages
 *   • icon tile      → auth screens and empty states
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaSectionHeaderProps } from "./DaSectionHeader.types";
import { DaBadge } from "../ui/badge/DaBadge";
import { DaIcon } from "../ui/icon/DaIcon";
import { DaIconTile } from "../ui/icon-tile/DaIconTile";
import DaText from "../ui/typography/DaText";

export function DaSectionHeader({
  eyebrow,
  icon,
  title,
  titleId,
  description,
  align = "left",
  size = "lg",
  className,
}: DaSectionHeaderProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {icon && (
        <DaIconTile
          size="md"
          tone="brand"
          className={cn("mb-3", align === "center" && "mx-auto")}
        >
          <DaIcon name={icon} size={24} />
        </DaIconTile>
      )}

      {eyebrow && <DaBadge>{eyebrow}</DaBadge>}

      <DaText
        tag={size === "lg" ? "h1" : "h2"}
        id={titleId}
        variant={size === "lg" ? "headlineLg" : "headlineMd"}
        className={cn(eyebrow && "mt-2")}
      >
        {title}
      </DaText>

      {description && (
        <DaText variant="bodyMd" className="mt-1">
          {description}
        </DaText>
      )}
    </div>
  );
}

export type { DaSectionHeaderProps } from "./DaSectionHeader.types";
