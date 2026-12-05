import type { DaIconName } from "../icon/DaIcon";

export interface DaSelectableCardProps {
  selected: boolean;
  onSelect: () => void;
  icon: DaIconName;
  title: string;
  subtitle: string;
  description: string;
  className?: string;
}
