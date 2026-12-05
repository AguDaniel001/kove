import type { ReactNode } from "react";

export interface DaAuthLayoutProps {
  /** Max-width class for the content column. Default: max-w-xl. */
  contentClassName?: string;
  children: ReactNode;
}
