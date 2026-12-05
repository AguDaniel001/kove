/**
 * DaDivider.tsx
 * ─────────────────────────────────────────────────────────────
 * Horizontal rule using the system border tokens.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaDividerProps } from "./DaDivider.types";

export function DaDivider({ tone = "soft", className }: DaDividerProps) {
  return (
    <div
      role="separator"
      className={cn(
        "border-t",
        tone === "faint" ? "border-neutral-100" : "border-border-soft",
        className,
      )}
    />
  );
}

export type { DaDividerProps, DividerTone } from "./DaDivider.types";
