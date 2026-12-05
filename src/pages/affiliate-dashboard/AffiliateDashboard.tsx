/**
 * AffiliateDashboard.tsx
 * ─────────────────────────────────────────────────────────────
 * Affiliate workspace shell. Owns the shared payout state and
 * composes the overview and payout sections.
 * ─────────────────────────────────────────────────────────────
 */

import React, { useMemo, useState } from "react";
import { Container, Stack } from "@/layout";
import type {
  AffiliateApplication,
  AuthUser,
  ViewMode,
} from "../../types";
import { AffiliateDashboardHeader } from "../../components/sections/affiliate/AffiliateDashboardHeader";
import { AffiliateMetricsSection } from "../../components/sections/affiliate/AffiliateMetricsSection";
import { AffiliateOverviewSection } from "../../components/sections/affiliate/AffiliateOverviewSection";
import { AffiliatePayoutsSection } from "../../components/sections/affiliate/AffiliatePayoutsSection";
import { AffiliatePayoutModal } from "../../components/sections/affiliate/AffiliatePayoutModal";
import { toAffiliatePayoutRecord } from "../../components/sections/affiliate/payout.utils";
import type {
  AffiliatePageCopy,
  AffiliateTab,
} from "../../components/sections/affiliate/affiliate.types";
import {
  usePayoutAccounts,
  usePayoutBalance,
  usePayoutHistory,
} from "../../features/payouts";
import { KycBanner } from "../../features/kyc/components/KycBanner";

export { calculateWithdrawalFee } from "../../components/sections/affiliate/affiliate.data";

interface AffiliateDashboardProps {
  onNavigate: (view: ViewMode) => void;
  applications?: AffiliateApplication[];
  onRequestPayoutSuccess: (amount: number) => void;
  activeTab?: AffiliateTab;
  onTabChange?: (tab: AffiliateTab) => void;
  currentUser: AuthUser | null;
  onSignOut: () => void;
}

export const AffiliateDashboard: React.FC<AffiliateDashboardProps> = ({
  onNavigate,
  applications = [],
  onRequestPayoutSuccess,
  activeTab: propActiveTab,
  onTabChange,
  currentUser,
  onSignOut,
}) => {
  const [internalTab, setInternalTab] = useState<AffiliateTab>("overview");
  const activeTab = propActiveTab || internalTab;

  const accountsQuery = usePayoutAccounts();
  const balanceQuery = usePayoutBalance();
  const historyQuery = usePayoutHistory();

  const availableBalance = balanceQuery.data?.available ?? 0;
  const pendingBalance = balanceQuery.data?.pending ?? 0;
  const payoutHistory = useMemo(
    () =>
      (historyQuery.data ?? []).map((record) =>
        toAffiliatePayoutRecord(
          record,
          accountsQuery.data?.find(
            (account) => account.id === record.payoutAccountId,
          ),
        ),
      ),
    [historyQuery.data, accountsQuery.data],
  );
  const [showPayoutModal, setShowPayoutModal] = useState(false);

  const handleTabChange = (tab: AffiliateTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const approvedCount = applications.filter(
    (application) => application.status === "approved",
  ).length;
  const totalClicks =
    applications.reduce(
      (total, application) => total + (application.clicks || 0),
      0,
    ) || 470;
  const totalConversions =
    applications.reduce(
      (total, application) => total + (application.conversions || 0),
      0,
    ) || 25;

  const pageCopy: AffiliatePageCopy =
    activeTab === "payouts"
        ? {
            title: "Payouts & Tariff",
            description:
              "Withdraw earnings and review your ₦1–₦10 withdrawal fee history.",
          }
        : {
            title: "Affiliate Dashboard",
            description:
              "Manage applied promotions, access creator marketing kits, track conversion links & withdraw earnings.",
          };

  const handlePayoutSuccess = (net: number) => {
    onRequestPayoutSuccess(net);
  };

  return (
    <div className="flex-1 bg-canvas min-h-full text-text-primary">
      <AffiliateDashboardHeader
        activeTab={activeTab}
        pageCopy={pageCopy}
        currentUser={currentUser}
        onTabChange={handleTabChange}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />

      <Container size="default" className="px-4 sm:px-6 py-8">
        <Stack gap="xl">
          <KycBanner role="affiliate" enabled={Boolean(currentUser)} />

          {activeTab === "overview" && (
            <AffiliateMetricsSection
              availableBalance={availableBalance}
              pendingBalance={pendingBalance}
              totalClicks={totalClicks}
              totalConversions={totalConversions}
              onOpenPayout={() => setShowPayoutModal(true)}
              onShowOverview={() => handleTabChange("overview")}
            />
          )}

          {activeTab === "overview" && (
            <AffiliateOverviewSection
              applications={applications}
              approvedCount={approvedCount}
            />
          )}

          {activeTab === "payouts" && (
            <AffiliatePayoutsSection
              availableBalance={availableBalance}
              pendingBalance={pendingBalance}
              payoutHistory={payoutHistory}
              onOpenPayout={() => setShowPayoutModal(true)}
            />
          )}
        </Stack>
      </Container>

      <AffiliatePayoutModal
        open={showPayoutModal}
        onClose={() => setShowPayoutModal(false)}
        availableBalance={availableBalance}
        accountName={currentUser?.name ?? "KOVE Affiliate"}
        onSuccess={handlePayoutSuccess}
      />
    </div>
  );
};
