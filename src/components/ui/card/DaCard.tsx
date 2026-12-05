/**
 * DaCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Surface container used for form panels and inset detail blocks.
 *
 *  surface → white panel with card border  (default)
 *  muted   → soft neutral panel
 *  qr      → compact white panel
 *  inset   → neutral-100 code / log block
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { cardVariantStyles } from "./DaCard.styles";
import type { DaCardProps } from "./DaCard.types";

export function DaCard({
  variant = "surface",
  className,
  children,
}: DaCardProps) {
  return (
    <div className={cn(cardVariantStyles[variant], className)}>{children}</div>
  );
}

export type { DaCardProps, CardVariant } from "./DaCard.types";
