import { Stack } from "@/layout";
import {
  DaButton,
  DaCard,
  DaIcon,
  DaSelectableCard,
} from "../../../ui";
import { DaSectionHeader } from "../../../composite";
import type { SignUpFlow } from "./useSignUpFlow";

interface SignUpRoleStepProps {
  flow: SignUpFlow;
}

export function SignUpRoleStep({ flow }: SignUpRoleStepProps) {
  return (
    <DaCard className="animate-in fade-in">
      <Stack gap="lg">
        <DaSectionHeader
          align="center"
          eyebrow="03. Role Segmentation"
          title="Choose your path"
        />

        <Stack gap="md" className="gap-3 pt-2">
          <DaSelectableCard
            selected={flow.selectedRole === "creator"}
            onSelect={() => flow.setSelectedRole("creator")}
            icon="layers"
            title="Creator"
            subtitle="Sell digital products"
            description="Upload eBooks, courses, templates, audio, or tickets. Configure affiliate commission rates and receive verified bank payouts."
          />

          <DaSelectableCard
            selected={flow.selectedRole === "affiliate"}
            onSelect={() => flow.setSelectedRole("affiliate")}
            icon="share"
            title="Affiliate"
            subtitle="Promote products"
            description="Discover high-converting resources, apply to campaigns, get tracked referral links, and earn 15% to 25% commissions."
          />
        </Stack>

        <DaButton size="lg" fullWidth onClick={flow.handleRoleContinue}>
          <span>
            {flow.selectedRole === "creator"
              ? "Create Creator Account"
              : "Create Affiliate Account"}
          </span>
          <DaIcon name="arrow-right" size={16} />
        </DaButton>
      </Stack>
    </DaCard>
  );
}
