/**
 * DaPlanTile.tsx
 * ─────────────────────────────────────────────────────────────
 * Selectable Free / Pro membership tile with a radio dot, price,
 * and feature bullets. Shared by the auth plan banner and the
 * sidebar membership card.
 *
 * Usage
 * ─────
 *   <DaPlanTile
 *     plan="free"
 *     selected={plan === "free"}
 *     onSelect={() => setPlan("free")}
 *     label="Free Plan"
 *     price="₦0"
 *     features={["Video: 30 min max", "50 auto affiliates"]}
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  planFeatureListStyles,
  planFeatureToneStyles,
  planPriceStyles,
  planRadioBaseStyles,
  planRadioStyles,
  planTileHeaderStyles,
  planTileNameStyles,
  planTileSizeStyles,
  planTileStateStyles,
} from "./DaPlanTile.styles";
import type { DaPlanTileProps } from "./DaPlanTile.types";
import DaIcon from "../icon/DaIcon";

export function DaPlanTile({
  plan,
  selected,
  onSelect,
  label,
  price,
  features,
  size = "md",
  className,
}: DaPlanTileProps) {
  const state = planTileStateStyles[size][plan];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "text-left transition-all cursor-pointer",
        planTileSizeStyles[size],
        selected ? state.selected : state.idle,
        className,
      )}
    >
      <div className={planTileHeaderStyles[size]}>
        <span className={planTileNameStyles}>
          <span
            className={cn(
              planRadioBaseStyles,
              selected
                ? planRadioStyles[plan].selected
                : planRadioStyles[plan].idle,
            )}
          >
            {selected && (
              <DaIcon name="check" size={10} className="stroke-[3]" />
            )}
          </span>
          <span>{label}</span>
        </span>

        <span className={planPriceStyles[plan]}>{price}</span>
      </div>

      <ul
        className={cn(
          planFeatureListStyles[size],
          planFeatureToneStyles[size][plan],
        )}
      >
        {features.map((feature) => (
          <li key={feature}>• {feature}</li>
        ))}
      </ul>
    </button>
  );
}

export type { DaPlanTileProps, PlanTileSize } from "./DaPlanTile.types";
