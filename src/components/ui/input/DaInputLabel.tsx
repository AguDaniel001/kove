/**
 * DaInputLabel.tsx
 * ─────────────────────────────────────────────────────────────
 * Label row rendered above the field shell.
 * Handles alignment, required marker, and htmlFor wiring.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { LabelAlign } from "./DaInput.types";
import DaText from "../typography/DaText";

type Props = {
  inputId: string;
  label: string;
  required?: boolean;
  labelAlign?: LabelAlign;
};

export function DaInputLabel({
  inputId,
  label,
  required,
  labelAlign = "left",
}: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-1",
        labelAlign === "right" ? "justify-end" : "justify-start",
      )}
    >
      <DaText
        variant="label"
        tag="label"
        htmlFor={inputId}
        className="block"
      >
        {label}
      </DaText>

      {required && (
        <span aria-hidden="true" className="text-red-500 text-xs leading-none">
          *
        </span>
      )}
    </div>
  );
}
