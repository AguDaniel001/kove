/**
 * DaStepper.tsx
 * ─────────────────────────────────────────────────────────────
 * Multi-step progress indicator with completed / active / idle
 * states and an optional explicit progress value.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import { stepperStyles } from "./DaStepper.styles";
import type { DaStepperProps } from "./DaStepper.types";

export function DaStepper({
  steps,
  current,
  progress,
  className,
}: DaStepperProps) {
  const resolvedProgress =
    progress ??
    ((current - 1) / Math.max(steps.length - 1, 1)) * 100;

  return (
    <div className={cn(stepperStyles.root, className)}>
      <div className={stepperStyles.track}>
        <div
          className={stepperStyles.progress}
          style={{ width: `${resolvedProgress}%` }}
        />
      </div>

      {steps.map((label, index) => {
        const num = index + 1;
        const isDone = current > num;
        const isActive = current === num;
        const state = isDone ? "done" : isActive ? "active" : "idle";

        return (
          <div key={label} className="flex flex-col items-center z-10">
            <div className={cn(stepperStyles.nodeBase, stepperStyles.node[state])}>
              {isDone ? "✓" : num}
            </div>
            <span
              className={cn(
                stepperStyles.labelBase,
                current >= num
                  ? stepperStyles.label.reached
                  : stepperStyles.label.idle,
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export type { DaStepperProps } from "./DaStepper.types";
