/**
 * DaDisclosure.tsx
 * ─────────────────────────────────────────────────────────────
 * Native <details> disclosure for developer / advanced panels.
 *
 * Usage
 * ─────
 *   <DaDisclosure summary="View gateway log">
 *     <DaCard variant="inset">…</DaCard>
 *   </DaDisclosure>
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaDisclosureProps } from "./DaDisclosure.types";
import DaText from "../typography/DaText";

export function DaDisclosure({
  summary,
  hideMarker = false,
  children,
  className,
  contentClassName,
}: DaDisclosureProps) {
  return (
    <details className={cn("text-text-muted", className)}>
      <DaText
        variant="caption"
        tag="summary"
        className={cn(
          "cursor-pointer select-none hover:text-text-secondary",
          hideMarker && "list-none [&::-webkit-details-marker]:hidden",
        )}
      >
        {summary}
      </DaText>
      <div className={cn("mt-2", contentClassName)}>{children}</div>
    </details>
  );
}

export type { DaDisclosureProps } from "./DaDisclosure.types";
