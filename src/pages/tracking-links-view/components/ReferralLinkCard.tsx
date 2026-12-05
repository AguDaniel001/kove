import { CheckCircle2 } from "lucide-react";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface ReferralLinkCardProps {
  referralUrl: string;
  copied: boolean;
  onCopy: () => void;
  onShowQr: () => void;
  onTestReferralPurchase: () => void;
}

export function ReferralLinkCard({
  referralUrl,
  copied,
  onCopy,
  onShowQr,
  onTestReferralPurchase,
}: ReferralLinkCardProps) {
  return (
    <Stack
      gap="md"
      className="bg-white rounded-2xl border border-border-card p-6 shadow-xs"
    >
      <Inline align="start" gap="md">
        <div className="w-10 h-10 rounded-xl bg-primary-muted flex items-center justify-center text-primary shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <Stack gap="xs">
          <DaText variant="itemTitleLg" tag="h3">
            Application Status
          </DaText>
          <DaText variant="bodyRelaxed" className="max-w-2xl text-neutral-600">
            Your application has been approved! You can now access the tracking
            links and marketing materials. All traffic routed through your
            referral URL will be credited 20% on completion.
          </DaText>
        </Stack>
      </Inline>

      <div className="pt-2">
        <DaText variant="label" tag="label" color="secondary" className="mb-1.5 block">
          Your Unique Referral Link
        </DaText>
        <Inline gap="sm">
          <DaText
            variant="metaMono"
            tag="div"
            className="flex-1 truncate rounded-lg border border-border bg-field px-3.5 py-2.5 text-xs text-text-primary"
          >
            {referralUrl}
          </DaText>
          <DaButton
            size="sm"
            prefixIcon={copied ? "check" : "copy"}
            onClick={onCopy}
            className="shrink-0 rounded-lg px-4 py-2.5 shadow-xs"
          >
            {copied ? "Copied!" : "Copy Link"}
          </DaButton>

          <DaButton
            iconOnly
            icon="qr-code"
            label="View scannable QR code"
            title="View Scannable QR Code"
            variant="secondary"
            size="md"
            onClick={onShowQr}
            className="rounded-lg shadow-xs"
          />
        </Inline>

        <Inline gap="md" className="mt-3 text-[11px] text-neutral-500">
          <DaButton
            variant="link"
            size="none"
            suffixIcon="arrow-right"
            onClick={onTestReferralPurchase}
            className="font-semibold text-primary"
          >
            Simulate checkout with this referral link
          </DaButton>
        </Inline>
      </div>
    </Stack>
  );
}
