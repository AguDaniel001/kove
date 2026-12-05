/**
 * DaOtpInput.tsx
 * ─────────────────────────────────────────────────────────────
 * Six-box one-time-passcode input with auto-advance and paste.
 *
 * Usage
 * ─────
 *   <DaOtpInput
 *     value={digits}
 *     onChange={setDigits}
 *     onComplete={verifyCode}
 *     autoFocus
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import { otpContainerStyles, otpInputStyles } from "./DaOtpInput.styles";
import type { DaOtpInputProps } from "./DaOtpInput.types";

export function DaOtpInput({
  value,
  onChange,
  onComplete,
  length = 6,
  autoFocus = false,
  disabled = false,
  className,
  inputClassName,
}: DaOtpInputProps) {
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    if (!autoFocus) return;
    const timer = setTimeout(() => refs.current[0]?.focus(), 100);
    return () => clearTimeout(timer);
  }, [autoFocus]);

  const handleChange = (index: number, raw: string) => {
    if (!/^\d*$/.test(raw)) return;

    const next = [...value];
    while (next.length < length) next.push("");
    next[index] = raw.slice(-1);
    onChange(next);

    if (raw && index < length - 1) {
      refs.current[index + 1]?.focus();
    }

    if (!next.includes("")) {
      onComplete?.(next.join(""));
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").trim();
    if (!new RegExp(`^\\d{${length}}$`).test(pasted)) return;

    onChange(pasted.split(""));
    onComplete?.(pasted);
  };

  return (
    <div
      className={cn(otpContainerStyles, className)}
      onPaste={handlePaste}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          disabled={disabled}
          value={value[index] ?? ""}
          aria-label={`Digit ${index + 1}`}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={cn(otpInputStyles, inputClassName)}
        />
      ))}
    </div>
  );
}

export type { DaOtpInputProps } from "./DaOtpInput.types";
