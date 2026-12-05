import type { ReactNode } from "react";
import type { DaIconName } from "../icon/DaIcon";

export type SidebarItemSize = "sm" | "md";
/** neutral → track grey · brand → brand tint · workspace → soft brand tint. */
export type SidebarActiveTone = "neutral" | "brand" | "workspace";
export type SidebarIconTone = "neutral" | "brand";

export interface DaSidebarItemProps {
  icon?: DaIconName;
  label: string;
  active?: boolean;
  /** Active row fill: neutral track or brand tint. */
  activeTone?: SidebarActiveTone;
  /** Icon accent colour, independent of the active row. */
  iconTone?: SidebarIconTone;
  /** md → primary nav (14px text) · sm → workspace switcher (12px). */
  size?: SidebarItemSize;
  onClick?: () => void;
  /** Count label, badge, dot, or icon rendered at the far right. */
  trailing?: ReactNode;
  className?: string;
}
