/**
 * sections/affiliate/index.ts
 * ─────────────────────────────────────────────────────────────
 * Barrel for the affiliate dashboard section modules.
 * ─────────────────────────────────────────────────────────────
 */

export { AffiliateDashboardHeader } from "./AffiliateDashboardHeader";
export { AffiliateMetricsSection } from "./AffiliateMetricsSection";
export { AffiliateOverviewSection } from "./AffiliateOverviewSection";
export { AffiliatePayoutsSection } from "./AffiliatePayoutsSection";
export { AffiliatePayoutModal } from "./AffiliatePayoutModal";

export {
  calculateWithdrawalFee,
  AFFILIATE_EARNINGS_CHART,
  AFFILIATE_PAYOUT_BANKS,
  AFFILIATE_TARIFF_TIERS,
  INITIAL_AFFILIATE_PAYOUT_HISTORY,
} from "./affiliate.data";

export type {
  AffiliateTab,
  AffiliatePageCopy,
  AffiliatePayoutRecord,
  AffiliatePayoutReceipt,
  AffiliateDashboardHeaderProps,
  AffiliateMetricsSectionProps,
  AffiliateOverviewSectionProps,
  AffiliatePayoutsSectionProps,
  AffiliatePayoutModalProps,
} from "./affiliate.types";
