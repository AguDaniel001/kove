import type { ReactNode } from "react";

export type DaCheckboxTone = "soft" | "strong";

export interface DaCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  tone?: DaCheckboxTone;
  disabled?: boolean;
  className?: string;
}
