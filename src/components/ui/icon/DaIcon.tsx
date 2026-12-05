/**
 * DaIcon.tsx
 * ─────────────────────────────────────────────────────────────
 * Design-system icon component.
 *
 * Usage
 * ─────
 *   <DaIcon name="user" />
 *   <DaIcon name="shield-check" size="lg" />
 *   <DaIcon name="alert-circle" className="text-red-500" />
 *   <DaIcon name="close" label="Close dialog" />
 * ─────────────────────────────────────────────────────────────
 */

import { ICON_MAP, type DaIconName } from "./DaIcon.registry";
import { ICON_FALLBACK_MODE, ICON_SIZE_MAP } from "./DaIcon.config";
import type { DaIconProps } from "./DaIcon.types";

function resolveSize(size: DaIconProps["size"]): number {
  if (size === undefined) return ICON_SIZE_MAP.md;
  if (typeof size === "number") return size;
  return ICON_SIZE_MAP[size] ?? ICON_SIZE_MAP.md;
}

export function DaIcon({
  name,
  size = "md",
  className,
  color,
  label,
}: DaIconProps) {
  const IconComponent = ICON_MAP[name as DaIconName];

  if (!IconComponent) {
    if (ICON_FALLBACK_MODE === "error") {
      throw new Error(`[DaIcon] Unknown icon name: "${name}".`);
    }
    if (ICON_FALLBACK_MODE === "warn") {
      console.warn(`[DaIcon] Unknown icon name: "${name}".`);
    }
    return null;
  }

  const px = resolveSize(size);
  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  return (
    <IconComponent
      size={px}
      className={className}
      color={color}
      {...a11y}
    />
  );
}

export type { DaIconName } from "./DaIcon.registry";
export default DaIcon;
