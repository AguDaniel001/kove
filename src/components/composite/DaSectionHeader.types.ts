import type { ReactNode } from "react";
import type { DaIconName } from "../ui/icon/DaIcon";

export interface DaSectionHeaderProps {
  /** Small uppercase eyebrow badge. */
  eyebrow?: string;
  /** Optional icon tile shown above the title (auth / empty states). */
  icon?: DaIconName;
  title: string;
  titleId?: string;
  description?: ReactNode;
  align?: "left" | "center";
  size?: "lg" | "md";
  className?: string;
}
