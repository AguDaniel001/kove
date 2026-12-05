/**
 * creator.types.ts
 * ─────────────────────────────────────────────────────────────
 * Shared types for the creator studio sections.
 * ─────────────────────────────────────────────────────────────
 */

import type {
  AuthUser,
  CreatorPlanType,
  Product,
  RecentActivityItem,
  ViewMode,
} from "../../../types";

export type CreatorTab =
  | "overview"
  | "products"
  | "tracking-links"
  | "payouts";

export type CreatorChartRange = "7days" | "30days";

export interface CreatorPageCopy {
  title: string;
  description: string;
}

export interface CreatorStudioHeaderProps {
  activeTab: CreatorTab;
  pageCopy: CreatorPageCopy;
  activePlan: CreatorPlanType;
  currentUser: AuthUser | null;
  onTabChange: (tab: CreatorTab) => void;
  onOpenPlan: () => void;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
}

export interface CreatorMetricsSectionProps {
  totalSalesAmount: number;
  totalCreatorEarnings: number;
  productCount: number;
  inReviewCount: number;
  onShowOverview: () => void;
  onShowProducts: () => void;
}

export interface CreatorOverviewSectionProps {
  chartRange: CreatorChartRange;
  onChartRangeChange: (range: CreatorChartRange) => void;
  recentActivities: RecentActivityItem[];
}

export interface CreatorProductsSectionProps {
  products: Product[];
  onOpenCreateProduct: () => void;
}

export interface CreatorPlanModalProps {
  open: boolean;
  activePlan: CreatorPlanType;
  subscribingPro: boolean;
  onClose: () => void;
  onSelectPlan: (plan: CreatorPlanType) => void;
}
