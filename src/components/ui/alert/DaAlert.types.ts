import type { ReactNode } from "react";

export type AlertVariant = "error" | "success" | "warning";
export type AlertSize = "sm" | "md";

export interface DaAlertProps {
  variant?: AlertVariant;
  /** sm → p-2.5 + 14px icon (compact dialogs). Default: "md". */
  size?: AlertSize;
  centered?: boolean;
  className?: string;
  children: ReactNode;
}
