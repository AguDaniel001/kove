import { DaButton, DaText } from "../../../components/ui";
import { DaModal } from "../../../components/ui/modal/DaModal";
import { DaModalHeader } from "../../../components/composite";

interface ReferralQrModalProps {
  onClose: () => void;
}

export function ReferralQrModal({ onClose }: ReferralQrModalProps) {
  return (
    <DaModal
      open
      onClose={onClose}
      labelledBy="referral-qr-title"
      showClose={false}
      size="sm"
      className="max-w-sm rounded-2xl p-0 text-center"
    >
      <DaModalHeader
        title="Scan Referral QR"
        titleId="referral-qr-title"
        onClose={onClose}
        closeLabel="Close QR dialog"
        closeTitle="Close QR dialog"
      />
      <div className="space-y-4 p-6">

        <div className="p-4 bg-canvas-soft rounded-xl border border-border-soft inline-block mx-auto">
          <svg viewBox="0 0 100 100" className="w-44 h-44 text-text-primary">
            <rect x="10" y="10" width="24" height="24" fill="currentColor" rx="2" />
            <rect x="15" y="15" width="14" height="14" fill="var(--color-canvas-soft)" />
            <rect x="18" y="18" width="8" height="8" fill="currentColor" />

            <rect x="66" y="10" width="24" height="24" fill="currentColor" rx="2" />
            <rect x="71" y="15" width="14" height="14" fill="var(--color-canvas-soft)" />
            <rect x="74" y="18" width="8" height="8" fill="currentColor" />

            <rect x="10" y="66" width="24" height="24" fill="currentColor" rx="2" />
            <rect x="15" y="71" width="14" height="14" fill="var(--color-canvas-soft)" />
            <rect x="18" y="74" width="8" height="8" fill="currentColor" />

            <circle cx="45" cy="20" r="3" fill="currentColor" />
            <circle cx="55" cy="22" r="3" fill="currentColor" />
            <circle cx="48" cy="32" r="3" fill="currentColor" />
            <circle cx="22" cy="48" r="3" fill="currentColor" />
            <circle cx="35" cy="50" r="3" fill="currentColor" />
            <circle cx="50" cy="50" r="4" fill="var(--color-primary)" />
            <circle cx="65" cy="48" r="3" fill="currentColor" />
            <circle cx="78" cy="45" r="3" fill="currentColor" />
            <circle cx="45" cy="65" r="3" fill="currentColor" />
            <circle cx="55" cy="75" r="3" fill="currentColor" />
            <circle cx="68" cy="68" r="3" fill="currentColor" />
            <circle cx="80" cy="78" r="3" fill="currentColor" />
          </svg>
        </div>

        <DaText variant="bodyMuted">
          Scan with mobile camera to test referral link routing and attribution.
        </DaText>

        <DaButton size="sm" onClick={onClose} className="w-full rounded-lg py-2">
          Done
        </DaButton>
      </div>
    </DaModal>
  );
}
