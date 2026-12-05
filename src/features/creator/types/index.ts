import type { ISODateString } from "../../../types/common.types";

export type CreatorPlanType = "free" | "pro";

export interface CreatorPlan {
  type: CreatorPlanType;
  name: string;
  price: number;
  currency: string;
  interval: "month" | "year";
  features: string[];
  active: boolean;
  renewsAt?: ISODateString;
}

export interface UpdateCreatorPlanPayload {
  plan: CreatorPlanType;
}
