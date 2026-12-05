export type PlanTileSize = "md" | "sm";

export interface DaPlanTileProps {
  plan: "free" | "pro";
  selected: boolean;
  onSelect: () => void;
  label: string;
  price: string;
  features: string[];
  /** md → auth banner · sm → sidebar membership card. */
  size?: PlanTileSize;
  className?: string;
}
