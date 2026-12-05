import type { ReactNode } from "react";

export type ActionBarAlign = "between" | "start" | "end";

export interface DaActionBarProps {
  align?: ActionBarAlign;
  divider?: boolean;
  className?: string;
  children: ReactNode;
}
