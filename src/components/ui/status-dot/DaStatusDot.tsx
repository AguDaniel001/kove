/**
 * DaStatusDot.tsx
 * ─────────────────────────────────────────────────────────────
 * Small emerald presence dot. Size can be overridden with
 * className (default 8px).
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaStatusDotProps } from "./DaStatusDot.types";

export function DaStatusDot({ pulse = false, className }: DaStatusDotProps) {
  return (
    <span
      className={cn(
        "w-2 h-2 rounded-full bg-emerald-500",
        pulse && "animate-pulse",
        className,
      )}
    />
  );
}

export type { DaStatusDotProps } from "./DaStatusDot.types";
