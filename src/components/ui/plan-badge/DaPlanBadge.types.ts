import type { ReactNode } from "react";

export type PlanBadgeSize = "xs" | "sm" | "md";

export interface DaPlanBadgeProps {
  plan: "free" | "pro";
  /** xs → membership card · sm → nav header · md → plan banner. */
  size?: PlanBadgeSize;
  /** Override the default FREE / PRO label. */
  children?: ReactNode;
  className?: string;
}
