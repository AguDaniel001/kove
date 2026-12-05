/**
 * DaSelect.tsx
 * ─────────────────────────────────────────────────────────────
 * Fully custom select — a trigger button plus a listbox menu,
 * instead of a native <select>. Gives us:
 *
 *   • one visual treatment across Chrome / Safari / Firefox
 *   • the KOVE navbar dropdown look for the menu
 *   • keyboard navigation (↑ ↓ Home End Enter Esc Tab)
 *   • correct combobox / listbox ARIA wiring
 *   • rich option content (flags, labels) without OS styling
 *
 * Usage
 * ─────
 *   <DaSelect
 *     label="Bank Name"
 *     value={bank}
 *     onChange={(e) => setBank(e.target.value)}
 *     options={[{ value: "gtb", label: "GTBank" }]}
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { DaInputBase } from "./DaInputBase";
import { iconSizeMap } from "./DaInput.styles";
import { DaSelectTrigger } from "./DaSelectTrigger";
import type { DaSelectOption, DaSelectProps } from "./DaSelect.types";
import { useDropdown } from "../../../hooks/useDropdown";
import DaIcon from "../icon/DaIcon";
import { DaSelectOptions } from "./DaSelectOptions";
import { handleDaSelectKeyDown } from "./DaSelect.keyboard";
import { useDaSelectValue } from "./useDaSelectValue";
import { useDaSelectOptionScroll } from "./useDaSelectOptionScroll";

export function DaSelect({
  options,
  placeholder = "Select an option",
  prefixIcon,
  variant = "filled",
  size = "md",
  status,
  label,
  labelAlign,
  helperText,
  error,
  success,
  warning,
  containerClassName,
  inputClassName,
  disabled,
  required,
  value: controlledValue,
  defaultValue,
  name,
  onChange,
  onBlur,
  "aria-label": ariaLabel,
}: DaSelectProps) {
  const { ref, open, toggle, close } = useDropdown();
  const listRef = React.useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const [menuPosition, setMenuPosition] = React.useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  } | null>(null);

  const baseId = React.useId();
  const listId = `${baseId}-listbox`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  // Duplicate option values (e.g. +1 for US and Canada) still resolve
  // to the first match — same behaviour as a native <select>.
  const { selectedIndex, selectedOption, setInternalValue } =
    useDaSelectValue(options, controlledValue, defaultValue);

  const hasFeedback = Boolean(error ?? success ?? warning ?? helperText);
  const iconSize = iconSizeMap[size];

  /** Open the menu with a sensible active row. Only called while closed. */
  const openMenu = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActiveIndex(index);
    toggle();
  };
  const handleSelect = (index: number) => {
    const option = options[index];
    if (!option) return;

    if (controlledValue === undefined) setInternalValue(option.value);

    const synthetic = {
      target: { name, value: option.value },
      currentTarget: { name, value: option.value },
    } as React.ChangeEvent<HTMLSelectElement>;

    onChange?.(synthetic);
    close();
    setActiveIndex(-1);
  };

  useDaSelectOptionScroll(listRef, open, activeIndex);

  React.useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null);
      return;
    }

    const updatePosition = () => {
      const trigger = ref.current?.querySelector('[role="combobox"]');
      if (!(trigger instanceof HTMLElement)) return;

      const rect = trigger.getBoundingClientRect();
      const gap = 4;
      const viewportHeight = window.innerHeight;
      const below = viewportHeight - rect.bottom - gap;
      const above = rect.top - gap;
      const placeBelow = below >= 160 || below >= above;
      const maxHeight = Math.max(
        96,
        Math.min(240, placeBelow ? below : above),
      );

      setMenuPosition({
        ...(placeBelow
          ? { top: rect.bottom + gap }
          : { bottom: viewportHeight - rect.top + gap }),
        left: rect.left,
        width: rect.width,
        maxHeight,
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, ref]);

  const renderIcon = (icon: React.ReactNode | string | undefined) =>
    typeof icon === "string" ? <DaIcon name={icon} size={iconSize} /> : icon;

  return (
    <div ref={ref}>
      <DaInputBase
        id={baseId}
        label={label}
        labelAlign={labelAlign}
        helperText={helperText}
        error={error}
        success={success}
        warning={warning}
        variant={variant}
        size={size}
        status={status}
        containerClassName={containerClassName}
        disabled={disabled}
        required={required}
        overlay={
          open && (
            <DaSelectOptions
              options={options}
              selectedIndex={selectedIndex}
              activeIndex={activeIndex}
              listId={listId}
              ariaLabel={ariaLabel ?? label}
              listRef={listRef}
              optionId={optionId}
              onSelect={handleSelect}
              onActivate={setActiveIndex}
              position={menuPosition}
            />
          )
        }
      >
        {prefixIcon && (
          <span
            aria-hidden="true"
            className="shrink-0 flex items-center text-text-muted"
          >
            {renderIcon(prefixIcon)}
          </span>
        )}

        <DaSelectTrigger
        id={baseId}
        listId={listId}
        ariaLabel={ariaLabel}
        required={required}
        error={error}
        open={open}
        activeIndex={activeIndex}
        optionId={optionId}
        disabled={disabled}
        hasFeedback={hasFeedback}
        size={size}
        selectedLabel={selectedOption?.label}
        placeholder={placeholder}
        iconSize={iconSize}
        inputClassName={inputClassName}
        onClick={() => {
          if (open) {
            close();
            setActiveIndex(-1);
          } else {
            openMenu();
          }
        }}
        onKeyDown={(event) =>
          handleDaSelectKeyDown(event, {
            open,
            activeIndex,
            optionCount: options.length,
            onOpen: () => openMenu(),
            onClose: () => {
              close();
              setActiveIndex(-1);
            },
            onSelect: handleSelect,
            onActivate: setActiveIndex,
          })
        }
        onBlur={onBlur}
        />
      </DaInputBase>
    </div>
  );
}

export type { DaSelectOption, DaSelectProps } from "./DaSelect.types";
