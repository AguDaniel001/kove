import type { ISODateString, ID } from "../../../types/common.types";

/**
 * Affiliate tracking links and referral statistics.
 */

export interface ReferralLink {
  id: ID;
  applicationId?: ID;
  productId: ID;
  productTitle: string;
  productCover?: string;
  code: string;
  url: string;
  clicks: number;
  conversions: number;
  earnings: number;
  isActive: boolean;
  createdAt: ISODateString;
}

export interface ReferralStats {
  linkId: ID;
  period: string;
  clicks: number;
  conversions: number;
  earnings: number;
  revenue: number;
  conversionRate: number;
}

export interface CreateReferralLinkPayload {
  productId: ID;
  applicationId?: ID;
  campaignId?: ID;
}

export type ReferralStatsPeriod = "7d" | "30d" | "90d" | "all";
