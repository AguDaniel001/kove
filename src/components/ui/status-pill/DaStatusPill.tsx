/**
 * DaStatusPill.tsx
 * ─────────────────────────────────────────────────────────────
 * Live status label with an optional pulsing dot.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaStatusPillProps } from "./DaStatusPill.types";

export function DaStatusPill({
  pulse = true,
  tone = "emerald",
  className,
  children,
}: DaStatusPillProps) {
  const toneStyles = {
    emerald: "text-emerald-700",
    amber: "text-amber-700",
    rose: "text-rose-700",
    neutral: "text-neutral-600",
    brand: "text-primary",
  };
  const dotStyles = {
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    neutral: "bg-neutral-400",
    brand: "bg-primary",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] font-mono font-medium",
        toneStyles[tone],
        className,
      )}
    >
      {pulse && (
        <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", dotStyles[tone])} />
      )}
      <span>{children}</span>
    </span>
  );
}

export type { DaStatusPillProps } from "./DaStatusPill.types";
