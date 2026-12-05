import type { ReactNode } from "react";

export interface DaStatusPillProps {
  pulse?: boolean;
  tone?: "emerald" | "amber" | "rose" | "neutral" | "brand";
  className?: string;
  children: ReactNode;
}
