import type { DaIconName } from "../icon/DaIcon";

export interface DaRadioCardProps {
  selected: boolean;
  onSelect: () => void;
  icon: DaIconName;
  title: string;
  /** Optional one-line description under the title. */
  subtitle?: string;
  className?: string;
}
