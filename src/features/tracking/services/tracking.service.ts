import { apiRequest } from "@/lib/axios";
import type {
  CreateReferralLinkPayload,
  ReferralLink,
  ReferralStats,
  ReferralStatsPeriod,
} from "../types";

const BASE = "/affiliate/links";

export const trackingService = {
  list(): Promise<ReferralLink[]> {
    return apiRequest<ReferralLink[]>({
      url: BASE,
      method: "GET",
    });
  },

  create(payload: CreateReferralLinkPayload): Promise<ReferralLink> {
    return apiRequest<ReferralLink>({
      url: BASE,
      method: "POST",
      data: payload,
    });
  },

  remove(linkId: string): Promise<void> {
    return apiRequest<void>({
      url: `${BASE}/${encodeURIComponent(linkId)}`,
      method: "DELETE",
    });
  },

  stats(
    linkId: string,
    period: ReferralStatsPeriod = "30d",
  ): Promise<ReferralStats> {
    return apiRequest<ReferralStats>({
      url: `${BASE}/${encodeURIComponent(linkId)}/stats`,
      method: "GET",
      params: { period },
    });
  },
};
