import React, { useState } from "react";
import { Container, Stack } from "@/layout";
import { ApplicationDetails } from "./components/ApplicationDetails";
import { ApplicationStepper } from "./components/ApplicationStepper";
import { ReferralLinkCard } from "./components/ReferralLinkCard";
import { ReferralQrModal } from "./components/ReferralQrModal";

interface TrackingLinksViewProps {
  onTestReferralPurchase: () => void;
}

export const TrackingLinksView: React.FC<TrackingLinksViewProps> = ({
  onTestReferralPurchase,
}) => {
  const [copied, setCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const referralUrl =
    "https://kove.network/p/creator-toolkit?ref=tayopromotes";

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="text-text-primary">
      <Container size="default" className="max-w-4xl px-4 sm:px-6 py-8">
        <Stack gap="xl">
          <ApplicationStepper />

          <ReferralLinkCard
            referralUrl={referralUrl}
            copied={copied}
            onCopy={handleCopyLink}
            onShowQr={() => setShowQrModal(true)}
            onTestReferralPurchase={onTestReferralPurchase}
          />

          <ApplicationDetails />
        </Stack>
      </Container>

      {showQrModal && <ReferralQrModal onClose={() => setShowQrModal(false)} />}
    </div>
  );
};
