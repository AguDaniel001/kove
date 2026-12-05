import type { IconTileSize, IconTileTone } from "./DaIconTile.types";

export const iconTileSizeStyles: Record<IconTileSize, string> = {
  sm: "p-1.5 rounded-lg",
  md: "w-12 h-12 rounded-xl",
};

export const iconTileToneStyles: Record<IconTileTone, string> = {
  brand: "bg-primary-muted text-primary",
  emerald: "bg-emerald-100 text-primary",
  neutral: "bg-neutral-100 text-text-secondary",
};
