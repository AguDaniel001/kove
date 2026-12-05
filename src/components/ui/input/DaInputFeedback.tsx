/**
 * DaInputFeedback.tsx
 * ─────────────────────────────────────────────────────────────
 * Bottom row rendered below the field shell.
 * Shows error / success / warning / helper copy.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { InputStatus } from "./DaInput.types";
import { statusStyles } from "./DaInput.styles";

type Props = {
  inputId: string;
  status: InputStatus;
  feedbackMsg?: string;
};

export function DaInputFeedback({ inputId, status, feedbackMsg }: Props) {
  if (!feedbackMsg) return null;

  return (
    <p
      id={`${inputId}-desc`}
      role={status === "error" ? "alert" : undefined}
      className={cn(
        "text-[10px] leading-relaxed",
        statusStyles[status].text,
      )}
    >
      {feedbackMsg}
    </p>
  );
}
