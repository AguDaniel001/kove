/**
 * DaIconTile.tsx
 * ─────────────────────────────────────────────────────────────
 * Tinted square that anchors an icon.
 *
 *  sm → 28px padded badge  (notice rows)
 *  md → 48px card tile     (selection cards)
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  iconTileSizeStyles,
  iconTileToneStyles,
} from "./DaIconTile.styles";
import type { DaIconTileProps } from "./DaIconTile.types";

export function DaIconTile({
  size = "md",
  tone = "brand",
  className,
  children,
}: DaIconTileProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0",
        iconTileSizeStyles[size],
        iconTileToneStyles[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}

export type {
  DaIconTileProps,
  IconTileSize,
  IconTileTone,
} from "./DaIconTile.types";
