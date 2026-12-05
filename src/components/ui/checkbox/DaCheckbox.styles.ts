import type { DaCheckboxTone } from "./DaCheckbox.types";

export const checkboxInputStyles =
  "mt-0.5 rounded text-primary accent-primary cursor-pointer";

export const checkboxLabelToneStyles: Record<DaCheckboxTone, "soft" | "strong"> = {
  soft: "soft",
  strong: "strong",
};
