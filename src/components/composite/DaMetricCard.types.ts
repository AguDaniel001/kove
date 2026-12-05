import type { DaIconName } from "../ui/icon/DaIcon.registry";
import type { ReactNode } from "react";

export interface DaMetricCardProps {
  label: string;
  value: string;
  icon: DaIconName;
  iconClassName?: string;
  footerLeft: ReactNode;
  footerRight: ReactNode;
  footerLeftClassName?: string;
  footerRightClassName?: string;
  highlighted?: boolean;
  onClick?: () => void;
  className?: string;
}
