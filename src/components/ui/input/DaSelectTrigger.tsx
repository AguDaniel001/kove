import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import { sizeStyles } from "./DaInput.styles";
import { selectTriggerStyles } from "./DaSelect.styles";
import DaIcon from "../icon/DaIcon";

interface DaSelectTriggerProps {
  id: string;
  listId: string;
  ariaLabel?: string;
  required?: boolean;
  error?: string;
  open: boolean;
  activeIndex: number;
  optionId: (index: number) => string;
  disabled?: boolean;
  hasFeedback: boolean;
  size: keyof typeof sizeStyles;
  selectedLabel?: string;
  placeholder: string;
  iconSize: number;
  inputClassName?: string;
  onClick: () => void;
  onKeyDown: React.KeyboardEventHandler<HTMLButtonElement>;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
}

export function DaSelectTrigger({
  id,
  listId,
  ariaLabel,
  required,
  error,
  open,
  activeIndex,
  optionId,
  disabled,
  hasFeedback,
  size,
  selectedLabel,
  placeholder,
  iconSize,
  inputClassName,
  onClick,
  onKeyDown,
  onBlur,
}: DaSelectTriggerProps) {
  return (
    <button
      id={id}
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-controls={listId}
      aria-activedescendant={
        open && activeIndex >= 0 ? optionId(activeIndex) : undefined
      }
      aria-label={ariaLabel}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={hasFeedback ? `${id}-desc` : undefined}
      disabled={disabled}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      className={cn(
        selectTriggerStyles,
        sizeStyles[size].native,
        selectedLabel ? "text-text-primary" : "text-text-muted",
        disabled && "cursor-not-allowed",
        inputClassName,
      )}
    >
      <span className="flex-1 truncate">{selectedLabel ?? placeholder}</span>
      <DaIcon
        name="chevron-down"
        size={iconSize}
        className={cn(
          "shrink-0 text-text-muted transition-transform duration-200",
          open && "rotate-180",
        )}
      />
    </button>
  );
}
