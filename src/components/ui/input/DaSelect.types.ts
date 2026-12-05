import * as React from "react";
import type { BaseDaInputProps } from "./DaInput.types";

export interface DaSelectOption {
  value: string;
  label: string;
}

export type DaSelectProps = BaseDaInputProps & {
  options: DaSelectOption[];
  /** Shown when no option is selected. Default: "Select an option". */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /**
   * Fired with a synthetic change event, so existing
   * `(e) => setX(e.target.value)` handlers keep working.
   */
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLButtonElement>) => void;
  /** Accessible name when the field has no visible label. */
  "aria-label"?: string;
};
