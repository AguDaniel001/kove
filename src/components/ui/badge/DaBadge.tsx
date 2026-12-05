/**
 * DaBadge.tsx
 * ─────────────────────────────────────────────────────────────
 * Small uppercase eyebrow / status label.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { badgeVariantStyles } from "./DaBadge.styles";
import type { DaBadgeProps } from "./DaBadge.types";

export function DaBadge({
  variant = "brand",
  className,
  children,
}: DaBadgeProps) {
  return (
    <span
      className={cn(
        "text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded",
        badgeVariantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export type { DaBadgeProps, BadgeVariant } from "./DaBadge.types";
