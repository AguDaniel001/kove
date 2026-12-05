import { DaModalHeader } from "../../../composite";

export function CreatorPlanHeader({ onClose }: { onClose: () => void }) {
  return (
    <DaModalHeader
      eyebrow="Creator Subscription"
      title="Select Your Creator Plan"
      titleId="creator-plan-title"
      icon="sparkles"
      tone="amber"
      variant="dark"
      onClose={onClose}
      closeLabel="Close plan dialog"
    />
  );
}
