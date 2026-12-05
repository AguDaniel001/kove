import { useState } from "react";
import type { DaSelectOption } from "./DaSelect.types";

export function useDaSelectValue(
  options: DaSelectOption[],
  controlledValue: string | undefined,
  defaultValue: string | undefined,
) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const currentValue =
    controlledValue !== undefined ? controlledValue : internalValue;
  const selectedIndex = options.findIndex(
    (option) => option.value === currentValue,
  );
  const selectedOption =
    selectedIndex >= 0 ? options[selectedIndex] : undefined;

  return {
    currentValue,
    selectedIndex,
    selectedOption,
    setInternalValue,
  };
}
