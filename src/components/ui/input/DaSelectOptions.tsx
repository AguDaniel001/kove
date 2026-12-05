import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../lib/utils/utils";
import {
  selectOptionStateStyles,
  selectOptionStyles,
  selectMenuStyles,
} from "./DaSelect.styles";
import type { DaSelectOption } from "./DaSelect.types";
import DaIcon from "../icon/DaIcon";

interface DaSelectOptionsProps {
  options: DaSelectOption[];
  selectedIndex: number;
  activeIndex: number;
  listId: string;
  ariaLabel?: string;
  listRef: React.RefObject<HTMLUListElement | null>;
  optionId: (index: number) => string;
  onSelect: (index: number) => void;
  onActivate: (index: number) => void;
  position: {
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  } | null;
}

export function DaSelectOptions({
  options,
  selectedIndex,
  activeIndex,
  listId,
  ariaLabel,
  listRef,
  optionId,
  onSelect,
  onActivate,
  position,
}: DaSelectOptionsProps) {
  if (!position) return null;

  return createPortal(
    <ul
      ref={listRef}
      id={listId}
      role="listbox"
      aria-label={ariaLabel}
      onMouseDown={(event) => event.stopPropagation()}
      className={selectMenuStyles}
      style={{
        position: "fixed",
        top: position.top,
        bottom: position.bottom,
        left: position.left,
        width: position.width,
        maxHeight: position.maxHeight,
      }}
    >
      {options.map((option, index) => {
        const isSelected = index === selectedIndex;
        const isActive = index === activeIndex;

        return (
          <li
            key={`${option.value}-${index}`}
            id={optionId(index)}
            role="option"
            aria-selected={isSelected}
            onMouseDown={(event) => {
              event.preventDefault();
              onSelect(index);
            }}
            onMouseEnter={() => onActivate(index)}
            className={cn(
              selectOptionStyles,
              isSelected
                ? selectOptionStateStyles.selected
                : isActive
                  ? selectOptionStateStyles.active
                  : selectOptionStateStyles.idle,
            )}
          >
            <span className="truncate">{option.label}</span>
            {isSelected && (
              <DaIcon
                name="check"
                size={14}
                className="text-primary shrink-0"
              />
            )}
          </li>
        );
      })}
    </ul>,
    document.body,
  );
}
