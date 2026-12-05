/**
 * DaLogo.tsx
 * ─────────────────────────────────────────────────────────────
 * KOVE wordmark with the forest-green status dot.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaLogoProps } from "./DaLogo.types";
import DaText from "../typography/DaText";

export function DaLogo({ onClick, className }: DaLogoProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="KOVE home"
      className={cn("flex items-center gap-2 group cursor-pointer", className)}
    >
      <DaText
        tag="span"
        size="xl"
        weight="bold"
        tracking="tight"
        color="primary"
        className="transition-colors group-hover:text-primary"
      >
        KOVE
      </DaText>
      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
    </button>
  );
}

export default DaLogo;
export type { DaLogoProps } from "./DaLogo.types";
