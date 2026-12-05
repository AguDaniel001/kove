/**
 * AffiliateDashboardHeader.tsx
 * ─────────────────────────────────────────────────────────────
 * Page heading, context actions, and the mobile tab switcher.
 * ─────────────────────────────────────────────────────────────
 */

import { DaButton, DaText } from "../../ui";
import { DaAccountMenu } from "../../composite";
import { Container, Inline } from "@/layout";
import type {
  AffiliateDashboardHeaderProps,
  AffiliateTab,
} from "./affiliate.types";

export function AffiliateDashboardHeader({
  activeTab,
  pageCopy,
  currentUser,
  onTabChange,
  onNavigate,
  onSignOut,
}: AffiliateDashboardHeaderProps) {
  const mobileTabs: { value: AffiliateTab; label: string }[] = [
    { value: "overview", label: "Overview" },
    { value: "payouts", label: "Payouts" },
  ];

  return (
    <div className="sticky top-0 z-30 border-b border-border-soft bg-surface">
      <Container className="flex items-center px-4 py-4 sm:px-6 md:h-16 md:py-0">
        <div className="w-full">
          <Inline align="start" justify="between" gap="md" className="gap-3">
        <div className="min-w-0">
          <DaText
            variant="headlineLg"
            className="truncate text-xl sm:text-2xl"
          >
            {pageCopy.title}
          </DaText>
        </div>

        <Inline gap="md" className="gap-3 shrink-0">
          <div className="sm:ml-1 sm:border-l sm:border-border-soft sm:pl-2.5">
            <DaAccountMenu
              currentUser={currentUser}
              onNavigate={onNavigate}
              onSignOut={onSignOut}
              mode="app"
              workspace="affiliate"
            />
          </div>
        </Inline>
      </Inline>

      {/* Mobile page switcher — desktop uses the sidebar */}
      <Inline gap="md" className="gap-1.5 md:hidden overflow-x-auto border-b border-border-soft pb-3 text-xs font-semibold">
        {mobileTabs.map((tab) => (
          <DaButton
            key={tab.value}
            variant={activeTab === tab.value ? "tabActive" : "tab"}
            size="sm"
            type="button"
            onClick={() => onTabChange(tab.value)}
            className="shrink-0 rounded-lg px-3 py-1.5"
          >
            {tab.label}
          </DaButton>
        ))}

      </Inline>
        </div>
      </Container>
    </div>
  );
}
