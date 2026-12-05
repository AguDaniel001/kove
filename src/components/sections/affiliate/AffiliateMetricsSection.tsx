/**
 * AffiliateMetricsSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Four interactive performance cards shown on the overview tab.
 * ─────────────────────────────────────────────────────────────
 */

import { DaMetricCard, DaMetricGrid } from "../../composite";
import type { AffiliateMetricsSectionProps } from "./affiliate.types";

export function AffiliateMetricsSection({
  availableBalance,
  pendingBalance,
  totalClicks,
  totalConversions,
  onOpenPayout,
  onShowOverview,
}: AffiliateMetricsSectionProps) {
  return (
    <DaMetricGrid>
      <DaMetricCard
        label="Available Balance"
        value={`₦${availableBalance.toLocaleString()}`}
        icon="wallet"
        iconClassName="bg-primary-muted text-primary"
        footerLeft={`Pending: ₦${pendingBalance.toLocaleString()}`}
        footerLeftClassName="text-text-muted font-medium"
        footerRight="Withdraw"
        footerRightClassName="text-emerald-700 font-bold group-hover:underline"
        onClick={onOpenPayout}
      />

      <DaMetricCard
        label="Total Clicks"
        value={totalClicks.toLocaleString()}
        icon="mouse-pointer-click"
        iconClassName="bg-blue-50 text-blue-700"
        footerLeft="↑ 18% vs last week"
        footerRight="By product"
      />

      <DaMetricCard
        label="Conversions"
        value={totalConversions.toLocaleString()}
        icon="shopping-bag"
        iconClassName="bg-emerald-50 text-emerald-700"
        footerLeft="↑ 20% vs last week"
        footerRight="View sales"
      />

      <DaMetricCard
        label="Conversion Rate"
        value={`${((totalConversions / Math.max(1, totalClicks)) * 100).toFixed(1)}%`}
        icon="percent"
        iconClassName="bg-purple-50 text-purple-700"
        footerLeft="↑ 1.4% this month"
        footerRight="View curve"
        onClick={onShowOverview}
      />
    </DaMetricGrid>
  );
}
