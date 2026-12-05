/**
 * DaAlert.tsx
 * ─────────────────────────────────────────────────────────────
 * Inline feedback message for form and flow errors.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { alertVariantStyles } from "./DaAlert.styles";
import type { DaAlertProps } from "./DaAlert.types";
import DaIcon from "../icon/DaIcon";

export function DaAlert({
  variant = "error",
  size = "md",
  centered = false,
  className,
  children,
}: DaAlertProps) {
  const config = alertVariantStyles[variant];
  const compact = size === "sm";

  return (
    <div
      role="alert"
      className={cn(
        "rounded-lg text-xs flex items-center",
        compact ? "p-2.5 gap-1.5" : "p-3 gap-2",
        config.box,
        centered && "justify-center",
        className,
      )}
    >
      <DaIcon name={config.icon} size={compact ? 14 : 16} className="shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export type { DaAlertProps, AlertVariant, AlertSize } from "./DaAlert.types";
