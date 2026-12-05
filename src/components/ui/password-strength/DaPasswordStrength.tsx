/**
 * DaPasswordStrength.tsx
 * ─────────────────────────────────────────────────────────────
 * Three-segment password strength meter.
 * Pair with getPasswordStrength() from lib/validation/password.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { passwordBarColors } from "./DaPasswordStrength.styles";
import type { DaPasswordStrengthProps } from "./DaPasswordStrength.types";
import DaText from "../typography/DaText";

export function DaPasswordStrength({
  score,
  label,
  className,
}: DaPasswordStrengthProps) {
  const color = passwordBarColors[score];

  return (
    <div className={cn("mt-1.5 flex items-center gap-2", className)}>
      <div className="flex-1 h-1 bg-neutral-100 rounded-full overflow-hidden flex gap-0.5">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={cn(
              "h-full flex-1",
              score >= step ? color : "bg-neutral-200",
            )}
          />
        ))}
      </div>
      <DaText variant="caption" tag="span" weight="medium" color="tertiary">
        {label}
      </DaText>
    </div>
  );
}

export type { DaPasswordStrengthProps } from "./DaPasswordStrength.types";
