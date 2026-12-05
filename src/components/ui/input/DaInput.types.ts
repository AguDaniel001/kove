import * as React from "react";
import type { DaIconName } from "../icon/DaIcon";

export type InputVariant = "filled" | "plain" | "ghost";
export type InputSize = "sm" | "md";
export type InputStatus = "default" | "error" | "success" | "warning";
export type LabelAlign = "left" | "right";

export type InputIconSlot = React.ReactNode | DaIconName;

export type BaseDaInputProps = {
  /** Visible label rendered above the field. */
  label?: string;
  labelAlign?: LabelAlign;
  /** Helper sentence shown below the field. Hidden when error is set. */
  helperText?: string;

  error?: string;
  success?: string;
  warning?: string;

  /** Leading icon — node or registered icon name. */
  prefixIcon?: InputIconSlot;
  /** Trailing icon — node or registered icon name. */
  suffixIcon?: InputIconSlot;

  variant?: InputVariant;
  size?: InputSize;
  status?: InputStatus;

  /** Extra classes on the outermost wrapper. */
  containerClassName?: string;
  /** Extra classes on the native input / select element. */
  inputClassName?: string;
};
