import type { ReactNode } from "react";
import type { DaIconName } from "../icon/DaIcon";

export type NoticeSize = "sm" | "md";

export interface DaNoticeProps {
  icon: DaIconName;
  title: string;
  /** sm → compact padding, 11px title, 10px body. Default: "md". */
  size?: NoticeSize;
  className?: string;
  children: ReactNode;
}
