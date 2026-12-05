/**
 * DaPlanPicker.tsx
 * ─────────────────────────────────────────────────────────────
 * Pre-entry membership tier chooser (Free / Pro) rendered as a
 * soft gradient banner with two selectable tiles.
 *
 * Usage
 * ─────
 *   <DaPlanPicker value={chosenPlan} onChange={setChosenPlan} />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaPlanPickerProps, DaPlanOption } from "./DaPlanPicker.types";
import {
  planGridStyles,
  planHeaderStyles,
  planHelperStyles,
  planPickerStyles,
  planTitleStyles,
} from "./DaPlanPicker.styles";
import { DaIcon } from "../ui/icon/DaIcon";
import { DaPlanBadge } from "../ui/plan-badge/DaPlanBadge";
import { DaPlanTile } from "../ui/plan-tile/DaPlanTile";
import DaText from "../ui/typography/DaText";

const DEFAULT_OPTIONS: DaPlanOption[] = [
  {
    value: "free",
    label: "Free Plan",
    activeLabel: "Free Plan",
    price: "₦0",
    features: [
      "Video: 30 min max",
      "Album: 15 min max",
      "50 auto affiliates",
      "Min commission: 20%",
      "Essential tools",
    ],
  },
  {
    value: "pro",
    label: "Pro Plan",
    activeLabel: "Pro (₦6,000/mo)",
    price: "₦6,000/mo",
    features: [
      "Unlimited video & audio",
      "Min commission: 15%",
      "Select min 3 custom affiliates",
      "Full tools & telemetry",
    ],
  },
];

export function DaPlanPicker({
  value,
  onChange,
  options = DEFAULT_OPTIONS,
  title = "Select Creator Plan",
  helperText = "Click below to choose your membership tier before entering:",
  className,
}: DaPlanPickerProps) {
  const activeOption =
    options.find((option) => option.value === value) ?? options[0];

  return (
    <div className={cn(planPickerStyles, className)}>
      <div className={planHeaderStyles}>
        <div className={planTitleStyles}>
          <DaIcon name="sparkles" size={14} className="text-primary" />
          <span>{title}</span>
        </div>

        <DaPlanBadge plan={activeOption.value} size="md">
          Active Choice: {activeOption.activeLabel}
        </DaPlanBadge>
      </div>

      <DaText variant="bodySmall" className={planHelperStyles}>{helperText}</DaText>

      <div className={planGridStyles}>
        {options.map((option) => (
          <DaPlanTile
            key={option.value}
            plan={option.value}
            selected={option.value === value}
            onSelect={() => onChange(option.value)}
            label={option.label}
            price={option.price}
            features={option.features}
          />
        ))}
      </div>
    </div>
  );
}

export type { DaPlanPickerProps, DaPlanOption } from "./DaPlanPicker.types";
