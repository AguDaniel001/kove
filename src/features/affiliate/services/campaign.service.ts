import { apiRequest } from "@/lib/axios";
import type { Paginated } from "../../../types/api.types";
import type { Campaign, CampaignListParams } from "../types";

export const campaignService = {
  available(params: CampaignListParams = {}): Promise<Paginated<Campaign>> {
    return apiRequest<Paginated<Campaign>>({
      url: "/campaigns",
      method: "GET",
      params,
    });
  },

  get(campaignId: string): Promise<Campaign> {
    return apiRequest<Campaign>({
      url: `/campaigns/${encodeURIComponent(campaignId)}`,
      method: "GET",
    });
  },
};
