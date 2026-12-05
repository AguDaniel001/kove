import { apiRequest } from "@/lib/axios";
import type { CreatorPlan, UpdateCreatorPlanPayload } from "../types";

export const creatorPlanService = {
  get(): Promise<CreatorPlan> {
    return apiRequest<CreatorPlan>({
      url: "/creator/plan",
      method: "GET",
    });
  },

  update(payload: UpdateCreatorPlanPayload): Promise<CreatorPlan> {
    return apiRequest<CreatorPlan>({
      url: "/creator/plan",
      method: "PATCH",
      data: payload,
    });
  },
};
