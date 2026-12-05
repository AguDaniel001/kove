/**
 * CreatorStudio.tsx
 * ─────────────────────────────────────────────────────────────
 * Creator workspace shell. Owns plan, tab, application, and
 * invitation state, then composes the studio sections.
 * ─────────────────────────────────────────────────────────────
 */

import React, { useMemo, useState } from "react";
import type {
  AuthUser,
  CreatorPlanType,
  Product,
  RecentActivityItem,
  ViewMode,
} from "../../types";
import {
  CreatorStudioHeader,
} from "../../components/sections/creator";
import type { CreatorPageCopy, CreatorTab } from "../../components/sections/creator";
import { useCreatorStudioState } from "./useCreatorStudioState";
import { CreatorStudioContent } from "./CreatorStudioContent";
import { AffiliatePayoutModal } from "../../components/sections/affiliate/AffiliatePayoutModal";
import { toAffiliatePayoutRecord } from "../../components/sections/affiliate/payout.utils";
import {
  usePayoutAccounts,
  usePayoutBalance,
  usePayoutHistory,
} from "../../features/payouts";

interface CreatorStudioProps {
  products: Product[];
  onOpenCreateProduct: () => void;
  onNavigate: (view: ViewMode) => void;
  onTestReferralPurchase: () => void;
  onRequestPayoutSuccess: (amount: number) => void;
  recentActivities: RecentActivityItem[];
  activeTab?: CreatorTab;
  onTabChange?: (tab: CreatorTab) => void;
  creatorPlan?: CreatorPlanType;
  onUpgradePlan?: () => void;
  onDowngradePlan?: () => void;
  currentUser: AuthUser | null;
  onSignOut: () => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({
  products,
  onOpenCreateProduct,
  onNavigate,
  onTestReferralPurchase,
  onRequestPayoutSuccess,
  recentActivities,
  activeTab: propActiveTab,
  onTabChange,
  creatorPlan: propCreatorPlan = "free",
  onUpgradePlan,
  onDowngradePlan,
  currentUser,
  onSignOut,
}) => {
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
  const studio = useCreatorStudioState(
    products,
    propActiveTab,
    propCreatorPlan,
    onUpgradePlan,
    onDowngradePlan,
  );
  const {
    activePlan,
    showPlanModal,
    setShowPlanModal,
    subscribingPro,
    planSuccessToast,
    activeTab,
    setInternalTab,
    chartRange,
    setChartRange,
    totalSalesAmount,
    totalCreatorEarnings,
    handleSelectPlan,
  } = studio;

  const inReviewCount = products.filter(
    (product) => (product.status ?? "published") === "in_review",
  ).length;

  const handleTabChange = (tab: CreatorTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };


  const pageCopy: CreatorPageCopy =
    activeTab === "products"
      ? {
          title: "Products",
          description:
            "Track products that are published or awaiting KOVE approval.",
        }
      : activeTab === "tracking-links"
          ? {
              title: "Tracking Links",
              description:
                "Track your application status and share referral links.",
            }
          : activeTab === "payouts"
            ? {
                title: "Payouts & Tariff",
                description:
                  "Withdraw earnings and review your withdrawal fee history.",
              }
            : {
            title: "Creator Dashboard",
            description:
              "Track your sales, earnings, and affiliate activity at a glance.",
            };

  const handlePayoutSuccess = (net: number) => {
    onRequestPayoutSuccess(net);
  };

  return (
    <div className="flex-1 bg-canvas min-h-full text-text-primary">
      <CreatorStudioHeader
        activeTab={activeTab}
        pageCopy={pageCopy}
        activePlan={activePlan}
        currentUser={currentUser}
        onTabChange={handleTabChange}
        onOpenPlan={() => setShowPlanModal(true)}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />

      <CreatorStudioContent
        activeTab={activeTab}
        activePlan={activePlan}
        products={products}
        recentActivities={recentActivities}
        inReviewCount={inReviewCount}
        totalSalesAmount={totalSalesAmount}
        totalCreatorEarnings={totalCreatorEarnings}
        availableBalance={availableBalance}
        pendingBalance={pendingBalance}
        payoutHistory={payoutHistory}
        chartRange={chartRange}
        setChartRange={setChartRange}
        showPlanModal={showPlanModal}
        setShowPlanModal={setShowPlanModal}
        subscribingPro={subscribingPro}
        planSuccessToast={planSuccessToast}
        kycEnabled={Boolean(currentUser)}
        onTabChange={handleTabChange}
        onOpenCreateProduct={onOpenCreateProduct}
        onOpenPayout={() => setShowPayoutModal(true)}
        onTestReferralPurchase={onTestReferralPurchase}
        onSelectPlan={handleSelectPlan}
      />

      <AffiliatePayoutModal
        open={showPayoutModal}
        onClose={() => setShowPayoutModal(false)}
        availableBalance={availableBalance}
        accountName={currentUser?.name ?? "KOVE Creator"}
        onSuccess={handlePayoutSuccess}
      />
    </div>
  );
};
