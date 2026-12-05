/**
 * DaSelectableCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Large radio-style option card with icon, title and description.
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import {
  selectableCardStateStyles,
  selectableCardStyles,
} from "./DaSelectableCard.styles";
import type { DaSelectableCardProps } from "./DaSelectableCard.types";
import DaIcon from "../icon/DaIcon";
import { DaIconTile } from "../icon-tile/DaIconTile";
import DaText from "../typography/DaText";

export function DaSelectableCard({
  selected,
  onSelect,
  icon,
  title,
  subtitle,
  description,
  className,
}: DaSelectableCardProps) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className={cn(
        selectableCardStyles,
        selected
          ? selectableCardStateStyles.selected
          : selectableCardStateStyles.idle,
        className,
      )}
    >
      <DaIconTile size="md" tone="brand">
        <DaIcon name={icon} size={24} />
      </DaIconTile>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <DaText tag="h3" size="sm" weight="bold" color="primary" leading="snug">
            {title}
          </DaText>
          {selected && <DaIcon name="check" size={16} className="text-primary" />}
        </div>

        <DaText
          tag="p"
          size="xs"
          weight="medium"
          color="secondary"
          className="mt-0.5"
        >
          {subtitle}
        </DaText>

        <DaText variant="bodySm" tag="p" className="mt-1">
          {description}
        </DaText>
      </div>
    </div>
  );
}

export type { DaSelectableCardProps } from "./DaSelectableCard.types";
