import type { ReactNode } from "react";
import type { DaIconName } from "../ui/icon/DaIcon.registry";

export type DaModalHeaderTone = "brand" | "amber" | "emerald" | "neutral";

export interface DaModalHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  icon?: DaIconName;
  iconNode?: ReactNode;
  tone?: DaModalHeaderTone;
  variant?: "light" | "dark";
  onClose?: () => void;
  closeLabel?: string;
  closeTitle?: string;
  className?: string;
}
