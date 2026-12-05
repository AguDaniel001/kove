/**
 * DaCheckbox.tsx
 * ─────────────────────────────────────────────────────────────
 * Checkbox with an inline label and two emphasis levels.
 *
 * Usage
 * ─────
 *   <DaCheckbox
 *     checked={agree}
 *     onChange={setAgree}
 *     label="I agree to the Terms of Service"
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { checkboxInputStyles } from "./DaCheckbox.styles";
import type { DaCheckboxProps } from "./DaCheckbox.types";
import DaText from "../typography/DaText";

export function DaCheckbox({
  checked,
  onChange,
  label,
  tone = "soft",
  disabled = false,
  className,
}: DaCheckboxProps) {
  return (
    <label
      className={cn(
        "flex items-start gap-2 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className={checkboxInputStyles}
      />
      <DaText
        variant="bodySm"
        tag="span"
        color={tone === "strong" ? "secondary" : "soft"}
      >
        {label}
      </DaText>
    </label>
  );
}

export type { DaCheckboxProps, DaCheckboxTone } from "./DaCheckbox.types";
