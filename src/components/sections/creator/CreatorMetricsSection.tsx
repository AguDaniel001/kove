/**
 * CreatorMetricsSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Four interactive performance cards shown on the overview tab.
 * ─────────────────────────────────────────────────────────────
 */

import { DaMetricCard, DaMetricGrid } from "../../composite";
import type { CreatorMetricsSectionProps } from "./creator.types";

export function CreatorMetricsSection({
  totalSalesAmount,
  totalCreatorEarnings,
  productCount,
  inReviewCount,
  onShowOverview,
  onShowProducts,
}: CreatorMetricsSectionProps) {
  return (
    <DaMetricGrid>
      <DaMetricCard
        label="Total Sales"
        value={`₦${totalSalesAmount.toLocaleString()}`}
        icon="trending-up"
        iconClassName="bg-emerald-50 text-emerald-700"
        footerLeft="This month"
        footerRight="View chart"
        onClick={onShowOverview}
      />

      <DaMetricCard
        label="Total Earnings"
        value={`₦${totalCreatorEarnings.toLocaleString()}`}
        icon="dollar-sign"
        iconClassName="bg-emerald-50 text-primary"
        footerLeft="80% net earnings"
        footerLeftClassName="text-emerald-700"
        footerRight="View breakdown"
        onClick={onShowOverview}
      />

      <DaMetricCard
        label="Active Products"
        value={productCount.toLocaleString()}
        icon="package"
        iconClassName="bg-primary-muted text-primary"
        footerLeft="Published & live"
        footerRight="View catalog"
        onClick={onShowProducts}
      />

      <DaMetricCard
        label="In Review"
        value={inReviewCount.toLocaleString()}
        icon="clock"
        iconClassName="bg-amber-50 text-amber-700"
        footerLeft="Awaiting KOVE approval"
        footerLeftClassName="text-amber-600"
        footerRight="View in products"
        onClick={onShowProducts}
      />
    </DaMetricGrid>
  );
}
