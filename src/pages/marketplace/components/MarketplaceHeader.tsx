import type { AuthUser, ViewMode } from "../../../types";
import { DaAccountMenu } from "../../../components/composite";
import { DaButton, DaText } from "../../../components/ui";
import { Container, Inline } from "@/layout";

interface MarketplaceHeaderProps {
  title: string;
  workspace: "creator" | "affiliate";
  currentUser: AuthUser | null;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
}

export function MarketplaceHeader({
  title,
  workspace,
  currentUser,
  onNavigate,
  onSignOut,
}: MarketplaceHeaderProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-border-strong bg-white shadow-xs">
      <Container className="px-4 py-3 sm:px-6 md:py-0">
        <Inline justify="between" gap="md" className="min-h-16 gap-3 md:h-16">
          <div className="min-w-0">
            <DaButton
              type="button"
              variant="ghost"
              size="none"
              prefixIcon="arrow-left"
              onClick={() =>
                onNavigate(
                  workspace === "creator"
                    ? "creator-studio"
                    : "affiliate-dashboard",
                )
              }
              className="mb-1 text-[11px] font-semibold text-neutral-500 hover:text-text-primary md:hidden"
            >
              Back to{" "}
              {workspace === "creator"
                ? "Creator Studio"
                : "Affiliate Dashboard"}
            </DaButton>
            <DaText variant="pageTitle" className="truncate text-lg sm:text-xl">
              {title}
            </DaText>
          </div>

          <DaAccountMenu
            currentUser={currentUser}
            onNavigate={onNavigate}
            onSignOut={onSignOut}
            mode="app"
            workspace={workspace}
            className="shrink-0"
          />
        </Inline>
      </Container>
    </div>
  );
}
