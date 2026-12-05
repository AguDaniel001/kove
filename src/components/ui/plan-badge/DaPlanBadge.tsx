/**
 * DaPlanBadge.tsx
 * ─────────────────────────────────────────────────────────────
 * Compact FREE / PRO membership pill used in navigation headers,
 * the sidebar membership card, and the auth plan banner.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  planBadgeSizeStyles,
  planBadgeToneStyles,
} from "./DaPlanBadge.styles";
import type { DaPlanBadgeProps } from "./DaPlanBadge.types";

export function DaPlanBadge({
  plan,
  size = "sm",
  children,
  className,
}: DaPlanBadgeProps) {
  const tone =
    plan === "free"
      ? size === "sm"
        ? planBadgeToneStyles.free.plain
        : planBadgeToneStyles.free.bordered
      : planBadgeToneStyles.pro;

  return (
    <span
      className={cn(
        "inline-flex items-center font-bold",
        planBadgeSizeStyles[size],
        tone,
        className,
      )}
    >
      {children ?? (plan === "pro" ? "PRO" : "FREE")}
    </span>
  );
}

export type { DaPlanBadgeProps, PlanBadgeSize } from "./DaPlanBadge.types";
