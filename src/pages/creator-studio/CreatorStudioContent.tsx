import { Container, Inline, Stack } from "@/layout";
import { DaIcon } from "../../components/ui";
import type {
  CreatorPlanType,
  Product,
  RecentActivityItem,
} from "../../types";
import {
  CreatorMetricsSection,
  CreatorOverviewSection,
  CreatorPlanModal,
  CreatorProductsSection,
} from "../../components/sections/creator";
import type {
  CreatorChartRange,
  CreatorTab,
} from "../../components/sections/creator";
import { AffiliatePayoutsSection } from "../../components/sections/affiliate/AffiliatePayoutsSection";
import type { AffiliatePayoutRecord } from "../../components/sections/affiliate/affiliate.types";
import { TrackingLinksView } from "../tracking-links-view/TrackingLinksView";
import { KycBanner } from "../../features/kyc/components/KycBanner";

interface CreatorStudioContentProps {
  activeTab: CreatorTab;
  activePlan: CreatorPlanType;
  products: Product[];
  recentActivities: RecentActivityItem[];
  inReviewCount: number;
  totalSalesAmount: number;
  totalCreatorEarnings: number;
  availableBalance: number;
  pendingBalance: number;
  payoutHistory: AffiliatePayoutRecord[];
  chartRange: CreatorChartRange;
  setChartRange: (range: CreatorChartRange) => void;
  showPlanModal: boolean;
  setShowPlanModal: (open: boolean) => void;
  subscribingPro: boolean;
  planSuccessToast: string | null;
  kycEnabled: boolean;
  onTabChange: (tab: CreatorTab) => void;
  onOpenCreateProduct: () => void;
  onOpenPayout: () => void;
  onTestReferralPurchase: () => void;
  onSelectPlan: (plan: "free" | "pro") => void;
}

export function CreatorStudioContent({
  activeTab,
  activePlan,
  products,
  recentActivities,
  inReviewCount,
  totalSalesAmount,
  totalCreatorEarnings,
  availableBalance,
  pendingBalance,
  payoutHistory,
  chartRange,
  setChartRange,
  showPlanModal,
  setShowPlanModal,
  subscribingPro,
  planSuccessToast,
  kycEnabled,
  onTabChange,
  onOpenCreateProduct,
  onOpenPayout,
  onTestReferralPurchase,
  onSelectPlan,
}: CreatorStudioContentProps) {
  const publishedCount = products.filter(
    (product) => (product.status ?? "published") === "published",
  ).length;

  return (
    <Container size="default" className="px-4 sm:px-6 py-6 sm:py-8">
      <Stack gap="lg">
        <KycBanner role="creator" enabled={kycEnabled} />

        {activeTab === "overview" && (
          <CreatorMetricsSection
            totalSalesAmount={totalSalesAmount}
            totalCreatorEarnings={totalCreatorEarnings}
            productCount={publishedCount}
            inReviewCount={inReviewCount}
            onShowOverview={() => onTabChange("overview")}
            onShowProducts={() => onTabChange("products")}
          />
        )}

        {activeTab === "overview" && (
          <CreatorOverviewSection
            chartRange={chartRange}
            onChartRangeChange={setChartRange}
            recentActivities={recentActivities}
          />
        )}

        {activeTab === "products" && (
          <CreatorProductsSection
            products={products}
            onOpenCreateProduct={onOpenCreateProduct}
          />
        )}

        {activeTab === "tracking-links" && (
          <TrackingLinksView
            onTestReferralPurchase={onTestReferralPurchase}
          />
        )}

        {activeTab === "payouts" && (
          <AffiliatePayoutsSection
            availableBalance={availableBalance}
            pendingBalance={pendingBalance}
            payoutHistory={payoutHistory}
            onOpenPayout={onOpenPayout}
          />
        )}

        {planSuccessToast && (
          <Inline
            gap="sm"
            className="fixed bottom-6 left-6 z-50 bg-cta text-white px-4 py-3 rounded-xl shadow-2xl gap-2.5 text-xs animate-in slide-in-from-bottom duration-300 border border-emerald-500/30"
          >
            <DaIcon
              name="sparkles"
              size={16}
              className="text-amber-400 shrink-0"
            />
            <span>{planSuccessToast}</span>
          </Inline>
        )}

        <CreatorPlanModal
          open={showPlanModal}
          activePlan={activePlan}
          subscribingPro={subscribingPro}
          onClose={() => setShowPlanModal(false)}
          onSelectPlan={onSelectPlan}
        />
      </Stack>
    </Container>
  );
}
