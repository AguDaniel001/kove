import type { ReactNode } from "react";

export type CardVariant = "surface" | "muted" | "qr" | "inset";

export interface DaCardProps {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
}
