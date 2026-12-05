import type { ReactNode } from "react";
import type { DaIconName } from "../ui/icon/DaIcon.registry";

export interface DaEmptyStateProps {
  icon: DaIconName;
  title: ReactNode;
  description: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  size?: "sm" | "md";
  className?: string;
  iconClassName?: string;
}
