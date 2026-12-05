import type { SidebarProps } from "../Sidebar";
import {
  DaPlanBadge,
  DaSidebarItem,
  DaSidebarSection,
} from "../ui";

export function SidebarWorkspaceNavigation({
  currentView,
  onNavigate,
  creatorPlan = "free",
  workspace = "creator",
  accountRole = null,
  creatorActiveTab = "overview",
  affiliateActiveTab = "overview",
  onOpenCreator,
  onOpenAffiliate,
}: Pick<
  SidebarProps,
  | "currentView"
  | "onNavigate"
  | "creatorPlan"
  | "workspace"
  | "accountRole"
  | "creatorActiveTab"
  | "affiliateActiveTab"
> & {
  onOpenCreator: (tab: NonNullable<SidebarProps["creatorActiveTab"]>) => void;
  onOpenAffiliate: (tab: NonNullable<SidebarProps["affiliateActiveTab"]>) => void;
}) {
  const showCreatorPages = workspace === "creator" && accountRole !== "affiliate";
  return (
    <>
      {/* Creator Studio Navigation */}
      {showCreatorPages ? (
        <DaSidebarSection
          key="creator"
          label="Creator Studio"
          collapsible
          trailing={
            creatorPlan === 'pro' ? (
              <DaPlanBadge plan="pro" size="sm" />
            ) : undefined
          }
        >
          <DaSidebarItem
            icon="layout-dashboard"
            iconTone="brand"
            activeTone="brand"
            label="Dashboard"
            active={
              currentView === 'creator-studio' &&
              (!creatorActiveTab || creatorActiveTab === 'overview')
            }
            onClick={() => onOpenCreator('overview')}
          />

          <DaSidebarItem
            icon="package"
            iconTone="brand"
            label="Products"
            activeTone="brand"
            active={currentView === 'creator-studio' && creatorActiveTab === 'products'}
            onClick={() => onOpenCreator('products')}
          />

          <DaSidebarItem
            icon="file-check"
            iconTone="brand"
            label="Tracking Links"
            active={currentView === 'creator-studio' && creatorActiveTab === 'tracking-links'}
            onClick={() => onOpenCreator('tracking-links')}
          />

          <DaSidebarItem
            icon="credit-card"
            iconTone="brand"
            label="Payouts & Tariff"
            activeTone="brand"
            active={currentView === 'creator-studio' && creatorActiveTab === 'payouts'}
            onClick={() => onOpenCreator('payouts')}
          />

        </DaSidebarSection>
      ) : (
        <DaSidebarSection key="affiliate" label="Affiliate Dashboard" collapsible>
          <DaSidebarItem
            icon="layout-dashboard"
            iconTone="brand"
            activeTone="brand"
            label="Overview"
            active={currentView === 'affiliate-dashboard' && affiliateActiveTab === 'overview'}
            onClick={() => onOpenAffiliate('overview')}
          />

          <DaSidebarItem
            icon="credit-card"
            iconTone="brand"
            label="Payouts & Tariff"
            activeTone="brand"
            active={currentView === 'affiliate-dashboard' && affiliateActiveTab === 'payouts'}
            onClick={() => onOpenAffiliate('payouts')}
          />
        </DaSidebarSection>
      )}
    </>
  );
}
