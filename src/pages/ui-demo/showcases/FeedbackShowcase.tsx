import { useState } from "react";
import {
  DaAlert,
  DaButton,
  DaCard,
  DaDisclosure,
  DaModal,
  DaNotice,
  DaQrCode,
  DaStepper,
  DaText,
} from "../../../components/ui";
import { Cluster, Grid, Stack } from "@/layout";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

export function FeedbackShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <UiDemoSection
      id="feedback"
      title="Feedback & overlays"
      description="Alerts, notices, disclosures, progress, QR codes and the accessible modal shell."
    >
      <Grid columns="auto-fit" minChildWidth="18rem" gap="md">
        <UiDemoBlock label="Alerts">
          <Stack gap="sm">
            <DaAlert variant="error">Payment could not be processed.</DaAlert>
            <DaAlert variant="success">Your product is now live.</DaAlert>
            <DaAlert variant="warning" size="sm">
              This link expires in 10 minutes.
            </DaAlert>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Notices">
          <Stack gap="sm">
            <DaNotice icon="shield-check" title="Secure session">
              A 6-digit code was sent to your phone number for verification.
            </DaNotice>
            <DaNotice icon="zap" title="Payouts are weekly" size="sm">
              Requested payouts arrive in your bank within 3 business days.
            </DaNotice>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Stepper">
          <Stack gap="md">
            <DaStepper
              steps={["Details", "Payment", "Review", "Done"]}
              current={2}
            />
            <DaText variant="caption" tag="p">
              Step 2 of 4 — Payment
            </DaText>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Disclosure">
          <DaCard variant="inset" className="bg-transparent p-0">
            <DaDisclosure summary="What is the affiliate commission?">
              <DaText variant="bodySm" tag="p" className="pt-2">
                Affiliates earn a share of every sale they refer. You choose the
                rate when publishing a product.
              </DaText>
            </DaDisclosure>
          </DaCard>
        </UiDemoBlock>

        <UiDemoBlock label="QR code">
          <Cluster gap="md">
            <DaQrCode value="https://kove.africa/s/tayo" alt="Tayo storefront" size={120} />
            <Stack gap="xs">
              <DaText variant="bodyStrong" tag="p">
                Storefront QR
              </DaText>
              <DaText variant="bodySm" tag="p">
                Point a phone camera to open the affiliate storefront.
              </DaText>
            </Stack>
          </Cluster>
        </UiDemoBlock>

        <UiDemoBlock label="Modal">
          <Stack gap="md">
            <DaText variant="bodySm" tag="p">
              The dialog traps focus context, locks background scroll and closes
              on Escape or backdrop click.
            </DaText>
            <DaButton
              variant="brand"
              prefixIcon="sparkles"
              onClick={() => setIsModalOpen(true)}
            >
              Open modal
            </DaButton>
          </Stack>
        </UiDemoBlock>
      </Grid>

      <DaModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        labelledBy="ui-demo-modal-title"
      >
        <Stack gap="md">
          <div id="ui-demo-modal-title">
            <DaText variant="headlineMd" tag="h2">
              Upgrade to Pro
            </DaText>
          </div>
          <DaText variant="bodyMd" tag="p">
            Unlock unlimited video length, unlimited affiliates and priority
            payouts for your storefront.
          </DaText>
          <DaNotice icon="zap" title="Pro plan" size="sm">
            Billed monthly. Cancel anytime from your settings.
          </DaNotice>
          <Cluster gap="sm" justify="end">
            <DaButton
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Not now
            </DaButton>
            <DaButton
              variant="brand"
              suffixIcon="arrow-right"
              onClick={() => setIsModalOpen(false)}
            >
              Upgrade
            </DaButton>
          </Cluster>
        </Stack>
      </DaModal>
    </UiDemoSection>
  );
}
