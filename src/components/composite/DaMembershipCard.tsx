/**
 * DaMembershipCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Creator membership panel for the sidebar: current tier badge,
 * stacked Free / Pro tiles, and an upgrade or downgrade action.
 *
 * Usage
 * ─────
 *   <DaMembershipCard
 *     plan={creatorPlan}
 *     onSelectPlan={setPlan}
 *     onOpenPlanModal={openUpgrade}
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import type { DaMembershipCardProps } from "./DaMembershipCard.types";
import {
  membershipHeaderStyles,
  membershipPanelStyles,
  membershipPromptStyles,
  membershipProActiveStyles,
  membershipProRowStyles,
  membershipTilesStyles,
  membershipTitleStyles,
  membershipWrapperStyles,
} from "./DaMembershipCard.styles";
import { DaButton } from "../ui/button/DaButton";
import { DaIcon } from "../ui/icon/DaIcon";
import { DaPlanBadge } from "../ui/plan-badge/DaPlanBadge";
import { DaPlanTile } from "../ui/plan-tile/DaPlanTile";
import DaText from "../ui/typography/DaText";

const FREE_FEATURES = [
  "30m video / 15m album max",
  "50 auto affiliates · Min 20% commission",
];

const PRO_FEATURES = [
  "Unlimited video & album length",
  "Min 15% commission · Min 3 custom affiliates",
];

export function DaMembershipCard({
  plan,
  onSelectPlan,
  onOpenPlanModal,
  className,
}: DaMembershipCardProps) {
  const upgrade = () => {
    if (onOpenPlanModal) {
      onOpenPlanModal();
    } else {
      onSelectPlan?.("pro");
    }
  };

  return (
    <div className={cn(membershipWrapperStyles, className)}>
      <div className={membershipPanelStyles}>
        <div className={membershipHeaderStyles}>
          <div className={membershipTitleStyles}>
            <DaIcon name="sparkles" size={14} className="text-primary" />
            <DaText
              tag="span"
              size="2xs"
              weight="bold"
              color="primary"
              uppercase
              tracking="wide"
            >
              Creator Membership
            </DaText>
          </div>

          <DaPlanBadge plan={plan} size="xs" />
        </div>

        <DaText variant="bodySmall" className={membershipPromptStyles}>
          Select your creator membership tier:
        </DaText>

        <div className={membershipTilesStyles}>
          <DaPlanTile
            plan="free"
            size="sm"
            selected={plan === "free"}
            onSelect={() => onSelectPlan?.("free")}
            label="Free Tier"
            price="₦0"
            features={FREE_FEATURES}
          />

          <DaPlanTile
            plan="pro"
            size="sm"
            selected={plan === "pro"}
            onSelect={() => {
              if (plan !== "pro") upgrade();
            }}
            label="Pro Plan"
            price="₦6,000/mo"
            features={PRO_FEATURES}
          />
        </div>

        {plan === "free" ? (
          <DaButton
            type="button"
            size="none"
            fullWidth
            className="py-1.5 gap-1 rounded-lg text-[10px] font-bold shadow-xs"
            onClick={upgrade}
          >
            <DaIcon
              name="sparkles"
              size={12}
              className="text-amber-400 fill-amber-400"
            />
            <span>Upgrade to Pro (₦6,000)</span>
          </DaButton>
        ) : (
          <div className={membershipProRowStyles}>
            <span className={membershipProActiveStyles}>
              <DaIcon name="check" size={12} />
              <span>Pro Active</span>
            </span>

            <DaButton
              type="button"
              variant="ghost"
              size="none"
              className="text-[10px] text-neutral-400 hover:text-neutral-700 underline"
              onClick={() => onSelectPlan?.("free")}
            >
              Switch to Free
            </DaButton>
          </div>
        )}
      </div>
    </div>
  );
}

export type { DaMembershipCardProps } from "./DaMembershipCard.types";
