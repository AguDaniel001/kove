/**
 * affiliate.types.ts
 * ─────────────────────────────────────────────────────────────
 * Shared types for the affiliate dashboard sections.
 * ─────────────────────────────────────────────────────────────
 */

import type {
  AffiliateApplication,
  AuthUser,
  ViewMode,
} from "../../../types";

export type AffiliateTab =
  | "overview"
  | "payouts";

export interface AffiliatePageCopy {
  title: string;
  description: string;
}

export interface AffiliatePayoutRecord {
  id: string;
  date: string;
  bank: string;
  gross: number;
  fee: number;
  net: number;
  status: string;
}

export interface AffiliatePayoutReceipt {
  gross: number;
  fee: number;
  net: number;
  bank: string;
  account: string;
  ref: string;
}

export interface AffiliateDashboardHeaderProps {
  activeTab: AffiliateTab;
  pageCopy: AffiliatePageCopy;
  currentUser: AuthUser | null;
  onTabChange: (tab: AffiliateTab) => void;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
}

export interface AffiliateMetricsSectionProps {
  availableBalance: number;
  pendingBalance: number;
  totalClicks: number;
  totalConversions: number;
  onOpenPayout: () => void;
  onShowOverview: () => void;
}

export interface AffiliateOverviewSectionProps {
  applications: AffiliateApplication[];
  approvedCount: number;
}

export interface AffiliatePayoutsSectionProps {
  availableBalance: number;
  pendingBalance: number;
  payoutHistory: AffiliatePayoutRecord[];
  isLoading?: boolean;
  onOpenPayout: () => void;
}

export interface AffiliatePayoutModalProps {
  open: boolean;
  onClose: () => void;
  availableBalance: number;
  accountName?: string;
  onSuccess: (net: number, record: AffiliatePayoutRecord) => void;
}
