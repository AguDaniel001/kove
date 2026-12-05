import { useId, useState } from "react";
import type { DaSidebarSectionProps } from "./DaSidebarSection.types";
import { cn } from "../../../lib/utils/utils";
import DaText from "../typography/DaText";
import DaIcon from "../icon/DaIcon";

export function DaSidebarSection({
  label,
  weight = "semibold",
  trailing,
  collapsible = false,
  defaultOpen = true,
  className,
  headerClassName,
  children,
}: DaSidebarSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  const isOpen = !collapsible || open;

  return (
    <div className={cn("space-y-1", className)}>
      {label &&
        (collapsible ? (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-controls={contentId}
            className={cn(
              "mb-1 flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-surface-subtle",
              headerClassName,
            )}
          >
            <span className="flex items-center gap-1.5">
              <DaIcon
                name="chevron-down"
                size={12}
                className={cn(
                  "shrink-0 text-neutral-400 transition-transform duration-200",
                  !isOpen && "-rotate-90",
                )}
              />
              <DaText
                tag="div"
                size="2xs"
                weight={weight}
                color="muted"
                uppercase
                tracking="wider"
              >
                {label}
              </DaText>
            </span>

            {trailing}
          </button>
        ) : (
          <div
            className={cn(
              "px-3 py-1.5 mb-2 flex items-center justify-between",
              headerClassName,
            )}
          >
            <DaText
              tag="div"
              size="2xs"
              weight={weight}
              color="muted"
              uppercase
              tracking="wider"
            >
              {label}
            </DaText>

            {trailing}
          </div>
        ))}

      {isOpen && (
        <div id={contentId} className="space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

export type { DaSidebarSectionProps } from "./DaSidebarSection.types";
