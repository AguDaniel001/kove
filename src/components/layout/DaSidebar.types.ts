import type { ReactNode } from "react";

export interface DaSidebarProps {
  onLogoClick: () => void;
  /** Settings / help rows pinned to the bottom. */
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}
