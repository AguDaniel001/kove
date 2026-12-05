import type { ReactNode } from "react";

export interface DaSidebarSectionProps {
  /** Uppercase eyebrow label. Omit for an unlabelled nav group. */
  label?: string;
  /** Label weight — medium for the workspace switcher. */
  weight?: "medium" | "semibold";
  /** Badge or action aligned to the right of the label. */
  trailing?: ReactNode;
  /** Render the label as an accordion toggle that reveals the items. */
  collapsible?: boolean;
  /** Initial expanded state when `collapsible` is enabled. */
  defaultOpen?: boolean;
  className?: string;
  headerClassName?: string;
  children: ReactNode;
}
