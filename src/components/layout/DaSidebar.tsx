/**
 * DaSidebar.tsx
 * ─────────────────────────────────────────────────────────────
 * Workspace sidebar shell: brand header, scrollable nav column,
 * footer actions.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaSidebarProps } from "./DaSidebar.types";
import DaLogo from "../ui/logo/DaLogo";

export function DaSidebar({
  onLogoClick,
  footer,
  className,
  children,
}: DaSidebarProps) {
  return (
    <aside
      className={cn(
        "w-64 border-r border-border-soft bg-surface flex flex-col shrink-0 h-full overflow-hidden text-text-primary",
        className,
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="h-16 shrink-0 flex items-center px-6 border-b border-border-faint">
          <DaLogo onClick={onLogoClick} />
        </div>

        <div className="p-4 space-y-6 overflow-y-auto flex-1">{children}</div>
      </div>

      {footer && (
        <div className="p-4 border-t border-border-faint space-y-1 shrink-0">{footer}</div>
      )}
    </aside>
  );
}

export type { DaSidebarProps } from "./DaSidebar.types";
