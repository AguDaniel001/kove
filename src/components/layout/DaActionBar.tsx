/**
 * DaActionBar.tsx
 * ─────────────────────────────────────────────────────────────
 * Footer / action row used at the bottom of forms and panels.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaActionBarProps } from "./DaActionBar.types";

const alignStyles = {
  between: "justify-between",
  start: "justify-start gap-3",
  end: "justify-end gap-2",
} as const;

export function DaActionBar({
  align = "between",
  divider = false,
  className,
  children,
}: DaActionBarProps) {
  return (
    <div
      className={cn(
        "flex items-center text-xs text-text-tertiary",
        alignStyles[align],
        divider && "pt-2 border-t border-border-soft",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type { DaActionBarProps, ActionBarAlign } from "./DaActionBar.types";
