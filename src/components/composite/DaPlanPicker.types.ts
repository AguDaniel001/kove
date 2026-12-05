import type { CreatorPlanType } from "../../types";

export interface DaPlanOption {
  value: CreatorPlanType;
  label: string;
  /** Shown in the "Active Choice: …" pill. */
  activeLabel: string;
  price: string;
  features: string[];
}

export interface DaPlanPickerProps {
  value: CreatorPlanType;
  onChange: (value: CreatorPlanType) => void;
  /** Defaults to the Free / Pro creator tiers. */
  options?: DaPlanOption[];
  title?: string;
  helperText?: string;
  className?: string;
}
