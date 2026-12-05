import { DaModalHeader } from "../../../../components/composite";

export function KoveAppHeader({ onClose }: { onClose: () => void }) {
  return (
    <DaModalHeader
      eyebrow="KOVE Native App"
      title="Download in the KOVE App"
      description="Offline Library Hub"
      icon="smartphone"
      tone="emerald"
      variant="dark"
      onClose={onClose}
      closeLabel="Close KOVE App dialog"
      closeTitle="Close KOVE App dialog"
    />
  );
}
