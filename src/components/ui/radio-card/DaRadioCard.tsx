/**
 * DaRadioCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Compact radio-style tile for two-up choices inside dialogs and
 * toolbars: icon + title + optional subtitle.
 *
 * Usage
 * ─────
 *   <DaRadioCard
 *     selected={role === "creator"}
 *     onSelect={() => setRole("creator")}
 *     icon="layers"
 *     title="Creator"
 *     subtitle="Sell & manage products"
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  radioCardHeaderStyles,
  radioCardStateStyles,
  radioCardStyles,
  radioCardSubtitleStyles,
} from "./DaRadioCard.styles";
import type { DaRadioCardProps } from "./DaRadioCard.types";
import DaIcon from "../icon/DaIcon";

export function DaRadioCard({
  selected,
  onSelect,
  icon,
  title,
  subtitle,
  className,
}: DaRadioCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        radioCardStyles,
        selected ? radioCardStateStyles.selected : radioCardStateStyles.idle,
        className,
      )}
    >
      <span className={radioCardHeaderStyles}>
        <DaIcon name={icon} size={14} />
        <span>{title}</span>
      </span>

      {subtitle && <span className={radioCardSubtitleStyles}>{subtitle}</span>}
    </button>
  );
}

export type { DaRadioCardProps } from "./DaRadioCard.types";
