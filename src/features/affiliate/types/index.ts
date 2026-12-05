import type { ISODateString, ID } from "../../../types/common.types";
import type { PaginationQuery } from "../../../types/api.types";

/**
 * Affiliate domain types: profile, campaigns, applications, invitations and
 * commissions.
 */

export type SocialPlatform = "Twitter" | "Instagram" | "TikTok" | "YouTube";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export interface AffiliateProfile {
  id: ID;
  userId: ID;
  name: string;
  username: string;
  avatar?: string;
  bio: string;
  niche: string;
  verified: boolean;
  totalSalesVolume: number;
  totalConversions: number;
  conversionRate: number;
  audienceReach: string;
  storefrontTitle: string;
  storefrontTagline: string;
  curatedProductIds: ID[];
  bannerUrl?: string;
  rating: number;
  reviewCount: number;
  socialLinks?: SocialLink[];
}

export interface UpdateAffiliateProfilePayload {
  name?: string;
  username?: string;
  bio?: string;
  niche?: string;
  storefrontTitle?: string;
  storefrontTagline?: string;
  bannerUrl?: string;
  socialLinks?: SocialLink[];
}

export type CampaignStatus = "open" | "paused" | "closed";

export interface Campaign {
  id: ID;
  productId: ID;
  productTitle: string;
  productCover?: string;
  description?: string;
  category?: string;
  creatorId: ID;
  creatorName: string;
  creatorHandle: string;
  commissionRate: number;
  status: CampaignStatus;
  productPrice: number;
  currency: string;
  affiliateCount: number;
  createdAt: ISODateString;
}

export interface CampaignListParams extends PaginationQuery {
  search?: string;
  category?: string;
  niche?: string;
}

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface AffiliateApplication {
  id: ID;
  campaignId?: ID;
  productId: ID;
  productTitle: string;
  productCover?: string;
  affiliateId: ID;
  applicantName: string;
  applicantHandle: string;
  applicantAvatar?: string;
  applicantBio?: string;
  socialLinks: SocialLink[];
  status: ApplicationStatus;
  submittedAt: ISODateString;
  commissionRate: number;
  clicks: number;
  conversions: number;
  earnings: number;
  uniqueRefCode?: string;
  rejectionReason?: string;
  specialPromotionLink?: string;
}

export interface ApplicationListParams extends PaginationQuery {
  status?: ApplicationStatus;
}

export interface ApplyToCampaignPayload {
  campaignId: ID;
  message?: string;
  socialLinks?: SocialLink[];
}

export interface AffiliateInvitation {
  id: ID;
  creatorId: ID;
  creatorName: string;
  creatorHandle?: string;
  creatorAvatar?: string;
  affiliateId: ID;
  affiliateUsername: string;
  productId: ID;
  productTitle: string;
  offeredCommissionRate: number;
  message?: string;
  status: "pending" | "accepted" | "declined";
  sentAt: ISODateString;
  respondedAt?: ISODateString;
}

export interface RespondToInvitationPayload {
  action: "accept" | "decline";
}

export type CommissionStatus = "pending" | "approved" | "paid";

export interface Commission {
  id: ID;
  applicationId?: ID;
  productId: ID;
  productTitle: string;
  amount: number;
  currency: string;
  status: CommissionStatus;
  earnedAt: ISODateString;
}

export interface CommissionSummary {
  totalEarned: number;
  pending: number;
  paid: number;
}
