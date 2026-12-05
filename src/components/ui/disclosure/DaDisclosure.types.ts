import type { ReactNode } from "react";

export interface DaDisclosureProps {
  summary: string;
  /** Hide the native <summary> marker (login / compact layouts). */
  hideMarker?: boolean;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}
