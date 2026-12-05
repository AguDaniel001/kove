/**
 * DaInputBase.tsx
 * ─────────────────────────────────────────────────────────────
 * Layout shell shared by DaInput and DaSelect.
 *
 * Render tree
 * ───────────
 *  <div>                  ← outer wrapper (containerClassName)
 *    <DaInputLabel />     ← label
 *    <div>                ← field shell (variant / status border)
 *      <div>              ← inner row (size padding + gap)
 *        {children}       ← prefix icon + native element + suffix
 *      </div>
 *    </div>
 *    <DaInputFeedback />  ← helper / validation message
 *  </div>
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import type { BaseDaInputProps, InputStatus } from "./DaInput.types";
import {
  shellStyles,
  sizeStyles,
  statusStyles,
  variantStyles,
} from "./DaInput.styles";
import { DaInputLabel } from "./DaInputLabel";
import { DaInputFeedback } from "./DaInputFeedback";

type Props = BaseDaInputProps & {
  id?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /**
   * Absolutely positioned content anchored to the field shell —
   * used by DaSelect for its listbox menu.
   */
  overlay?: React.ReactNode;
  children: React.ReactNode;
};

export function DaInputBase({
  label,
  labelAlign = "left",
  helperText,
  error,
  success,
  warning,
  variant = "filled",
  size = "md",
  status: statusProp,
  containerClassName,
  required,
  disabled,
  readOnly,
  overlay,
  children,
  id,
}: Props) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const status: InputStatus =
    statusProp ??
    (error ? "error" : success ? "success" : warning ? "warning" : "default");

  const feedbackMsg = error ?? success ?? warning ?? helperText;

  return (
    <div className={cn("flex flex-col gap-1", containerClassName)}>
      {label && (
        <DaInputLabel
          inputId={inputId}
          label={label}
          required={required}
          labelAlign={labelAlign}
        />
      )}

      <div className="relative">
        <div
          className={cn(
            shellStyles,
            variantStyles[variant],
            statusStyles[status].border,
            disabled && "opacity-50 pointer-events-none",
            readOnly && "cursor-default select-none",
          )}
          aria-describedby={feedbackMsg ? `${inputId}-desc` : undefined}
        >
          <div
            className={cn(
              "flex flex-1 items-center min-w-0",
              sizeStyles[size].row,
            )}
          >
            {children}
          </div>
        </div>

        {overlay}
      </div>

      <DaInputFeedback
        inputId={inputId}
        status={status}
        feedbackMsg={feedbackMsg}
      />
    </div>
  );
}
