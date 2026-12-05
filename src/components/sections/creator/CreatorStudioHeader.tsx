/**
 * CreatorStudioHeader.tsx
 * ─────────────────────────────────────────────────────────────
 * Page heading, plan actions, and the mobile tab switcher.
 * ─────────────────────────────────────────────────────────────
 */

import { Container, Inline, Cluster } from "@/layout";
import { DaButton, DaIcon, DaText } from "../../ui";
import { DaAccountMenu } from "../../composite";
import type {
  CreatorStudioHeaderProps,
  CreatorTab,
} from "./creator.types";

export function CreatorStudioHeader({
  activeTab,
  pageCopy,
  activePlan,
  currentUser,
  onTabChange,
  onOpenPlan,
  onNavigate,
  onSignOut,
}: CreatorStudioHeaderProps) {
  const mobileTabs: { value: CreatorTab; label: string }[] = [
    { value: "overview", label: "Dashboard" },
    { value: "products", label: "Products" },
    { value: "tracking-links", label: "Tracking Links" },
    { value: "payouts", label: "Payouts" },
  ];

  const contextActions = (
    <>
      {activeTab === "overview" && (
        <>
          {activePlan === "pro" && (
            <DaButton
              variant="secondary"
              size="sm"
              type="button"
              onClick={onOpenPlan}
              prefixIcon="sparkles"
              className="px-3 py-2 rounded-xl border shadow-2xs bg-gradient-to-r from-amber-50 to-primary-muted border-amber-300 text-text-primary"
              title="Click to view and manage Creator Plans"
            >
              Pro Plan (₦6,000/mo)
            </DaButton>
          )}
        </>
      )}
    </>
  );

  return (
    <div className="sticky top-0 z-30 border-b border-border-soft bg-surface">
      <Container className="flex items-center px-4 py-4 sm:px-6 md:h-16 md:py-0">
        <div className="w-full">
          <Inline align="start" justify="between" gap="md" className="gap-3">
        <div className="min-w-0">
          <DaText variant="pageTitle" tag="h1" className="truncate text-text-primary">
            {pageCopy.title}
          </DaText>
        </div>

        <Inline gap="md" className="gap-2.5 shrink-0">
          <Cluster gap="md" className="gap-2.5 hidden sm:flex">
            {contextActions}
          </Cluster>

          <div className="sm:ml-1 sm:border-l sm:border-border-soft sm:pl-2.5">
            <DaAccountMenu
              currentUser={currentUser}
              onNavigate={onNavigate}
              onSignOut={onSignOut}
              mode="app"
              workspace="creator"
            />
          </div>
        </Inline>
      </Inline>

      {activeTab === "overview" && (
        <Cluster gap="md" className="gap-2.5 mt-3 sm:hidden">
          {contextActions}
        </Cluster>
      )}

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

        <span className="mx-0.5 h-5 w-px shrink-0 bg-border-soft" aria-hidden />

        <DaButton
          variant="secondary"
          size="sm"
          type="button"
          onClick={() => onNavigate("marketplace")}
          className="shrink-0 rounded-lg px-3 py-1.5"
        >
          Store
        </DaButton>
        <DaButton
          variant="secondary"
          size="sm"
          type="button"
          onClick={() => onNavigate("library")}
          className="shrink-0 rounded-lg px-3 py-1.5"
        >
          My Library
        </DaButton>
        <DaButton
          variant="secondary"
          size="sm"
          type="button"
          onClick={() => onNavigate("settings")}
          className="shrink-0 rounded-lg px-3 py-1.5"
        >
          Settings
        </DaButton>
      </Inline>
        </div>
      </Container>
    </div>
  );
}
