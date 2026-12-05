import { Inline, Stack } from "@/layout";
import { DaActionBar } from "../../../layout";
import {
  DaAlert,
  DaButton,
  DaCard,
  DaDisclosure,
  DaIcon,
  DaOtpInput,
  DaText,
} from "../../../ui";
import { DaSectionHeader } from "../../../composite";
import { OtpDeliveryPanel } from "../OtpDeliveryPanel";
import type { SignUpFlow } from "./useSignUpFlow";

interface SignUpOtpStepProps {
  flow: SignUpFlow;
}

export function SignUpOtpStep({ flow }: SignUpOtpStepProps) {
  return (
    <DaCard className="animate-in fade-in">
      <Stack gap="lg">
        <DaSectionHeader
          align="center"
          size="md"
          eyebrow="02. Mobile Phone Verification"
          title="Verify Your Mobile Device"
          description={
            <>
              Enter the 6-digit passcode sent to{" "}
              <strong className="text-neutral-800">{flow.fullPhone}</strong>
            </>
          }
        />

        <OtpDeliveryPanel
          fullPhone={flow.fullPhone}
          whatsappHref={flow.whatsappHref}
          phoneQrValue={flow.phoneQrValue}
          showPhoneQr={flow.showPhoneQr}
          onToggleQr={() => flow.setShowPhoneQr((visible) => !visible)}
          noticeTitle="Passcode Dispatched to Your Mobile Handset"
          noticeCopy={
            <>
              Sent via carrier gateway to{" "}
              <strong className="text-neutral-700">{flow.fullPhone}</strong>.
              For your security and earnings protection, OTP passcodes are
              delivered directly to your phone and are never displayed on
              desktop screens.
            </>
          }
          channelTitle="Instant Phone Channels"
          whatsappLabel="Receive on WhatsApp"
          qrLabel="Scan QR with Phone"
          qrDescription="Scan with your phone camera to view your OTP passcode on your phone screen:"
          qrDeviceLabel="Device"
          qrPadding="py-2"
        />

        <Stack gap="md">
          <DaOtpInput
            value={flow.otpDigits}
            onChange={flow.handleOtpChange}
            onComplete={flow.verifyOtpCode}
            autoFocus
          />

          {flow.otpError && (
            <DaAlert variant="error" centered className="animate-in fade-in">
              {flow.otpError}
            </DaAlert>
          )}
        </Stack>

        <DaButton
          type="button"
          size="lg"
          fullWidth
          loading={flow.isVerifying}
          disabled={flow.otpDigits.includes("")}
          onClick={() => flow.verifyOtpCode(flow.otpDigits.join(""))}
        >
          {flow.isVerifying ? (
            "Verifying Code with Gateway..."
          ) : (
            <>
              <DaIcon
                name="shield-check"
                size={16}
                className="text-emerald-400"
              />
              <span>Verify &amp; Proceed to Workspace Setup</span>
            </>
          )}
        </DaButton>

        <DaActionBar align="between" divider>
          <DaButton
            type="button"
            variant="ghost"
            size="none"
            prefixIcon="arrow-left"
            className="gap-1"
            onClick={() => flow.setStep(1)}
          >
            <span>Change phone number</span>
          </DaButton>

          <div>
            {flow.countdown > 0 ? (
              <DaText size="xs" color="tertiary">
                Resend in{" "}
                <strong className="text-text-primary tabular-nums">
                  {flow.countdown}s
                </strong>
              </DaText>
            ) : (
              <DaButton
                type="button"
                variant="link"
                size="none"
                className="gap-1"
                onClick={flow.triggerSmsOtp}
              >
                <DaIcon name="refresh" size={12} />
                <span>Resend Code</span>
              </DaButton>
            )}
          </div>
        </DaActionBar>

        <DaDisclosure
          summary="Testing on local development? View gateway log"
          className="border-t border-neutral-100 pt-2"
        >
          <DaCard
            variant="inset"
            className="flex items-center justify-between gap-3"
          >
            <DaText variant="captionMono" tag="span" className="font-mono">
              Gateway payload routed to {flow.fullPhone}
            </DaText>
            <DaButton
              type="button"
              variant="micro"
              size="none"
              onClick={flow.autoFillOtp}
            >
              Fill Code ({flow.generatedOtp})
            </DaButton>
          </DaCard>
        </DaDisclosure>
      </Stack>
    </DaCard>
  );
}
