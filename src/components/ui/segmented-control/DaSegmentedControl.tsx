/**
 * DaSegmentedControl.tsx
 * ─────────────────────────────────────────────────────────────
 * Two-up segmented switcher for mutually exclusive modes.
 *
 * Usage
 * ─────
 *   <DaSegmentedControl
 *     ariaLabel="Sign-in method"
 *     value={authMethod}
 *     onChange={setAuthMethod}
 *     options={[
 *       { value: "phone_otp", label: "Phone & SMS OTP" },
 *       { value: "email_password", label: "Email & Password" },
 *     ]}
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  segmentedItemStateStyles,
  segmentedItemStyles,
  segmentedRootStyles,
} from "./DaSegmentedControl.styles";
import type { DaSegmentedControlProps } from "./DaSegmentedControl.types";

export function DaSegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: DaSegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(segmentedRootStyles, className)}
    >
      {options.map((option) => {
        const active = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              segmentedItemStyles,
              active
                ? segmentedItemStateStyles.active
                : segmentedItemStateStyles.idle,
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export type {
  DaSegmentedControlProps,
  DaSegmentedOption,
} from "./DaSegmentedControl.types";
