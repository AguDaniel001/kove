/**
 * CreatorPlanModal.tsx
 * ─────────────────────────────────────────────────────────────
 * Free vs Pro creator subscription comparison and checkout.
 * ─────────────────────────────────────────────────────────────
 */

import { Stack } from "@/layout";
import { DaButton, DaModal, DaText } from "../../ui";
import { DaActionBar } from "../../layout";
import { CreatorPlanHeader } from "./plan-modal/CreatorPlanHeader";
import { CreatorPlanCards } from "./plan-modal/CreatorPlanCards";
import type { CreatorPlanModalProps } from "./creator.types";

export function CreatorPlanModal({
  open,
  activePlan,
  subscribingPro,
  onClose,
  onSelectPlan,
}: CreatorPlanModalProps) {
  return (
    <DaModal
      open={open}
      onClose={onClose}
      labelledBy="creator-plan-title"
      showClose={false}
      size="lg"
      className="max-w-2xl rounded-3xl p-0 overflow-hidden flex flex-col"
    >
      <CreatorPlanHeader onClose={onClose} />

      {/* Body */}
      <Stack
        gap="md"
        className="gap-5 p-6 max-h-[78vh] overflow-y-auto"
      >
        <DaText variant="bodySmall" className="text-neutral-600 leading-relaxed">
          Choose the plan that suits your catalog. You can start on the Free Plan
          or upgrade to Pro anytime for full flexibility over video duration,
          custom affiliate recruitment, and lower commission minimums.
        </DaText>

        <CreatorPlanCards
          open={open}
          activePlan={activePlan}
          subscribingPro={subscribingPro}
          onClose={onClose}
          onSelectPlan={onSelectPlan}
        />

        <div className="p-3 bg-notice rounded-xl border border-border-card text-center text-[11px] text-neutral-500">
          Payments are securely processed in Nigerian Naira via Paystack &amp;
          Flutterwave. Cancel anytime in studio settings.
        </div>
      </Stack>

      {/* Footer */}
      <DaActionBar
        align="end"
        divider
        className="bg-notice px-6 py-4"
      >
        <DaButton
          variant="secondary"
          size="sm"
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl"
        >
          Close
        </DaButton>
      </DaActionBar>
    </DaModal>
  );
}
