import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { useDropdown } from "../../hooks/useDropdown";
import type { ViewMode } from "../../types";
import type { NavbarScreen } from "../mobile-navbar/types";
import { DaButton, DaText } from "../ui";

interface NavbarScreenSwitcherProps {
  currentView: ViewMode;
  screens: NavbarScreen[];
  onNavigate: (view: ViewMode) => void;
}

function getScreenLabel(view: ViewMode) {
  const labels: Partial<Record<ViewMode, string>> = {
    landing: "Landing Page",
    signup: "Sign Up & Onboarding",
    login: "Sign In (OTP)",
    marketplace: "Marketplace",
    "product-detail": "Product Details",
    "creator-studio": "Creator Studio",
    "affiliate-dashboard": "Affiliate Dashboard",
    checkout: "Checkout",
    "ui-demo": "UI Components",
  };
  return labels[view] ?? "My Library";
}

export function NavbarScreenSwitcher({
  currentView,
  screens,
  onNavigate,
}: NavbarScreenSwitcherProps) {
  const screenMenu = useDropdown();

  return (
    <div className="relative hidden lg:block" ref={screenMenu.ref}>
      <DaButton
        variant="secondary"
        size="sm"
        onClick={screenMenu.toggle}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
        title="Switch between the reference mockups"
      >
        <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
        <DaText tag="span" variant="metaSm" className="hidden sm:inline text-neutral-500">
          Screen:
        </DaText>
        <DaText tag="span" variant="bodyStrong" className="text-text-primary capitalize">
          {getScreenLabel(currentView)}
        </DaText>
        <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
      </DaButton>

      {screenMenu.open && (
        <div className="absolute right-0 sm:left-0 sm:right-auto mt-2 w-64 rounded-xl bg-white border border-border shadow-lg p-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
          <DaText variant="overline" tag="div" className="px-2.5 py-1 text-neutral-400">
            All Architecture Screens
          </DaText>
          {screens.map((screen) => (
            <DaButton
              key={screen.id}
              variant={currentView === screen.id ? "tabActive" : "ghost"}
              size="none"
              onClick={() => {
                onNavigate(screen.id);
                screenMenu.close();
              }}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs ${
                currentView === screen.id ? "text-primary" : "text-neutral-700"
              }`}
            >
              <DaText tag="span" variant="bodySmall" className="text-inherit">
                {screen.label}
              </DaText>
              {currentView === screen.id && (
                <Check className="w-3.5 h-3.5 text-primary" />
              )}
            </DaButton>
          ))}
        </div>
      )}
    </div>
  );
}
