import type { ReactNode } from "react";

export type ModalSize = "sm" | "md" | "lg";

export interface DaModalProps {
  open: boolean;
  onClose: () => void;
  /** Id of the heading that names the dialog. */
  labelledBy?: string;
  /** Fallback accessible name when there is no visible heading. */
  ariaLabel?: string;
  size?: ModalSize;
  showClose?: boolean;
  closeLabel?: string;
  /** Extra classes on the dimmed backdrop. */
  overlayClassName?: string;
  className?: string;
  children: ReactNode;
}
