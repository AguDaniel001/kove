import type { CreatorPlanType } from "../../types";

export interface DaMembershipCardProps {
  plan: CreatorPlanType;
  /** Direct plan switch (free tier, downgrade). */
  onSelectPlan?: (plan: CreatorPlanType) => void;
  /** Prefer a full upgrade modal when available. */
  onOpenPlanModal?: () => void;
  className?: string;
}
