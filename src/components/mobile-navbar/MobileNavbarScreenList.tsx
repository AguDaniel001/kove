import type { ViewMode } from "../../types";
import type { NavbarScreen } from "./types";
import { Check } from "lucide-react";
import { DaButton, DaText } from "../ui";

interface MobileNavbarScreenListProps {
  screens: NavbarScreen[];
  currentView: ViewMode;
  onSelect: (view: ViewMode) => void;
}

export function MobileNavbarScreenList({
  screens,
  currentView,
  onSelect,
}: MobileNavbarScreenListProps) {
  return (
    <div className="mt-7 border-t border-border-soft pt-6">
      <DaText variant="overline" tag="p" className="px-1 text-neutral-400">
        All Screens
      </DaText>
      <div className="mt-2 space-y-0.5">
        {screens.map((screen) => {
          const isActive = currentView === screen.id;
          return (
            <DaButton
              key={screen.id}
              variant={isActive ? "tabActive" : "ghost"}
              size="none"
              onClick={() => onSelect(screen.id)}
              className={`w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs ${
                isActive ? "text-primary" : "text-neutral-700"
              }`}
            >
              <DaText tag="span" variant="bodySmall" className="text-inherit">
                {screen.label}
              </DaText>
              {isActive && <Check className="h-3.5 w-3.5 text-primary" />}
            </DaButton>
          );
        })}
      </div>
    </div>
  );
}
