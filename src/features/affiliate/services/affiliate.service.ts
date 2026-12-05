import { apiRequest } from "@/lib/axios";
import type { Paginated } from "../../../types/api.types";
import type {
  AffiliateApplication,
  AffiliateInvitation,
  AffiliateProfile,
  ApplicationListParams,
  ApplyToCampaignPayload,
  Commission,
  CommissionSummary,
  RespondToInvitationPayload,
  UpdateAffiliateProfilePayload,
} from "../types";

const BASE = "/affiliate";

export const affiliateService = {
  getProfile(): Promise<AffiliateProfile> {
    return apiRequest<AffiliateProfile>({
      url: `${BASE}/profile`,
      method: "GET",
    });
  },

  updateProfile(
    payload: UpdateAffiliateProfilePayload,
  ): Promise<AffiliateProfile> {
    return apiRequest<AffiliateProfile>({
      url: `${BASE}/profile`,
      method: "PATCH",
      data: payload,
    });
  },

  listApplications(
    params: ApplicationListParams = {},
  ): Promise<Paginated<AffiliateApplication>> {
    return apiRequest<Paginated<AffiliateApplication>>({
      url: `${BASE}/applications`,
      method: "GET",
      params,
    });
  },

  applyToCampaign(
    payload: ApplyToCampaignPayload,
  ): Promise<AffiliateApplication> {
    return apiRequest<AffiliateApplication>({
      url: `${BASE}/applications`,
      method: "POST",
      data: payload,
    });
  },

  listInvitations(): Promise<AffiliateInvitation[]> {
    return apiRequest<AffiliateInvitation[]>({
      url: `${BASE}/invitations`,
      method: "GET",
    });
  },

  respondToInvitation(
    invitationId: string,
    payload: RespondToInvitationPayload,
  ): Promise<AffiliateInvitation> {
    return apiRequest<AffiliateInvitation>({
      url: `${BASE}/invitations/${encodeURIComponent(invitationId)}/respond`,
      method: "POST",
      data: payload,
    });
  },

  listCommissions(): Promise<Commission[]> {
    return apiRequest<Commission[]>({
      url: `${BASE}/commissions`,
      method: "GET",
    });
  },

  getCommissionSummary(): Promise<CommissionSummary> {
    return apiRequest<CommissionSummary>({
      url: `${BASE}/commissions/summary`,
      method: "GET",
    });
  },
};
