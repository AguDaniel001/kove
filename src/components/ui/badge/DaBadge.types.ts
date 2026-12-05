import type { ReactNode } from "react";

export type BadgeVariant = "brand" | "neutral" | "count";

export interface DaBadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}
