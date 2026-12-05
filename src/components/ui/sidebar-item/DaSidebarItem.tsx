/**
 * DaSidebarItem.tsx
 * ─────────────────────────────────────────────────────────────
 * Sidebar navigation row: icon, label, optional trailing count /
 * badge / dot / icon.
 *
 * Usage
 * ─────
 *   <DaSidebarItem
 *     icon="layout-dashboard"
 *     label="Dashboard"
 *     active={tab === "overview"}
 *     onClick={() => setTab("overview")}
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import {
  sidebarItemBaseStyles,
  sidebarItemIconToneStyles,
  sidebarItemSizeStyles,
  sidebarItemStateStyles,
  sidebarItemTrailingStyles,
} from "./DaSidebarItem.styles";
import type { DaSidebarItemProps } from "./DaSidebarItem.types";
import DaIcon from "../icon/DaIcon";

export function DaSidebarItem({
  icon,
  label,
  active = false,
  activeTone = "neutral",
  iconTone = "neutral",
  size = "md",
  onClick,
  trailing,
  className,
}: DaSidebarItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={cn(
        sidebarItemBaseStyles,
        sidebarItemSizeStyles[size],
        active
          ? sidebarItemStateStyles[activeTone]
          : sidebarItemStateStyles.idle,
        className,
      )}
    >
      {icon && (
        <DaIcon
          name={icon}
          size={16}
          className={sidebarItemIconToneStyles[iconTone]}
        />
      )}

      <span>{label}</span>

      {trailing && <span className={sidebarItemTrailingStyles}>{trailing}</span>}
    </button>
  );
}

export type {
  DaSidebarItemProps,
  SidebarItemSize,
  SidebarActiveTone,
  SidebarIconTone,
} from "./DaSidebarItem.types";
