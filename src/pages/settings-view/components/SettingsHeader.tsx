import type { AuthUser, ViewMode } from "../../../types";
import { DaAccountMenu } from "../../../components/composite";
import { DaButton, DaIcon, DaText } from "../../../components/ui";
import { Container, Inline } from "@/layout";

interface SettingsHeaderProps {
  currentUser: AuthUser | null;
  workspace: "creator" | "affiliate";
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
  backView: ViewMode;
  backLabel: string;
}

export function SettingsHeader({
  currentUser,
  workspace,
  onNavigate,
  onSignOut,
  backView,
  backLabel,
}: SettingsHeaderProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-border-soft bg-surface">
      <Container className="flex items-center px-4 py-4 sm:px-6 md:h-16 md:py-0">
        <div className="w-full">
          <Inline align="start" justify="between" gap="md" className="gap-3">
            <div className="min-w-0">
              <DaText variant="pageTitle" tag="h1" className="truncate text-text-primary">
                Settings
              </DaText>
              <DaButton
                variant="ghost"
                size="none"
                prefixIcon="arrow-left"
                onClick={() => onNavigate(backView)}
                className="mt-2 gap-1.5 text-xs font-semibold text-primary md:hidden"
              >
                Back to {backLabel}
              </DaButton>
            </div>

            <Inline gap="sm" className="shrink-0 gap-2.5">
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
