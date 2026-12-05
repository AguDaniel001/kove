import type { ReactNode } from "react";

export type IconTileSize = "sm" | "md";
export type IconTileTone = "brand" | "emerald" | "neutral";

export interface DaIconTileProps {
  size?: IconTileSize;
  tone?: IconTileTone;
  className?: string;
  children: ReactNode;
}
