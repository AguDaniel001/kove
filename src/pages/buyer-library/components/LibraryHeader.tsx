import type { AuthUser, ViewMode } from "../../../types";
import { DaAccountMenu } from "../../../components/composite";
import { Container, Inline } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface LibraryHeaderProps {
  currentUser: AuthUser | null;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
  workspace: "creator" | "affiliate";
}

export function LibraryHeader({
  currentUser,
  onNavigate,
  onSignOut,
  workspace,
}: LibraryHeaderProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-border-soft bg-white">
      <Container
        size="narrow"
        className="flex items-center px-4 sm:px-6 py-4 md:h-16 md:py-0"
      >
        <div className="w-full">
          <Inline justify="between" gap="md" className="gap-3">
            <div className="min-w-0">
              <DaButton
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
                className="mb-1 gap-1.5 text-[11px] font-semibold text-neutral-500 md:hidden"
              >
                Back to{" "}
                {workspace === "creator" ? "Creator Studio" : "Affiliate Dashboard"}
              </DaButton>
              <DaText variant="pageTitle" className="truncate">
                My Library
              </DaText>
            </div>

            <Inline gap="sm" className="shrink-0">
              <DaAccountMenu
                currentUser={currentUser}
                onNavigate={onNavigate}
                onSignOut={onSignOut}
                mode="app"
                workspace={workspace}
              />
            </Inline>
          </Inline>
        </div>
      </Container>
    </div>
  );
}
