import type { AuthRole } from "../../auth/types";

/**
 * Deferred identity verification (KYC) types.
 *
 * Status is independent of payouts: a user can be verified while still needing
 * to add a payout account, and vice-versa.
 */

export type KycStatus =
  | "not_started"
  | "draft"
  | "pending"
  | "approved"
  | "rejected"
  | "requires_action";

export type KycIdType = "nin" | "passport" | "drivers_license" | "voters_card";

export type AffiliatePlatform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "x"
  | "blog"
  | "other";

export type KycDocumentType = "id_document" | "selfie" | "business_registration";

export interface KycFormState {
  legalName: string;
  dateOfBirth: string;
  bvn: string;
  idType: KycIdType;
  idNumber: string;
  address: string;
  city: string;
  businessName: string;
  businessRegistrationNumber: string;
  audienceNiche: string;
  primaryPlatform: AffiliatePlatform;
  primaryPlatformUrl: string;
}

export interface KycDraft extends KycFormState {
  role: AuthRole;
}

export interface KycStatusResponse {
  status: KycStatus;
  role: AuthRole;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  requiredActions?: string[];
}

export interface KycDocument {
  id: string;
  type: KycDocumentType;
  fileName: string;
  uploadedAt: string;
}
