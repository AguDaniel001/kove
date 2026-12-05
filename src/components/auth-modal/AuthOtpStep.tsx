import { Grid, Inline, Stack } from "@/layout";
import { DaActionBar } from "../layout";
import {
  DaAlert,
  DaButton,
  DaCard,
  DaDisclosure,
  DaIcon,
  DaNotice,
  DaOtpInput,
  DaQrCode,
  DaStatusPill,
  DaText,
} from "../ui";
import type { useAuthModal } from "./useAuthModal";

interface AuthOtpStepProps {
  flow: ReturnType<typeof useAuthModal>;
}

export function AuthOtpStep({ flow }: AuthOtpStepProps) {
  return (
    <Stack gap="md" className="pt-2 text-xs">
      <Inline justify="between" align="center" gap="none">
        <DaText size="xs" color="tertiary">
          Code dispatched to{" "}
          <strong className="font-semibold text-text-primary">
            {flow.fullPhone}
          </strong>
        </DaText>
        <DaButton
          type="button"
          variant="link"
          size="none"
          className="text-[11px]"
          onClick={() => flow.setStep("details")}
        >
          Change Number
        </DaButton>
      </Inline>

      <DaNotice
        icon="shield-check"
        size="sm"
        title="Delivered Directly to Your Handset"
        className="p-2.5"
      >
        For your earnings security, one-time passcodes are sent to mobile
        networks and never exposed on desktop web pages.
      </DaNotice>

      <DaCard variant="muted" className="p-2.5">
        <Stack gap="sm">
          <Inline justify="between" align="center" gap="none">
            <DaText size="2xs" weight="semibold" color="secondary">
              Instant Mobile Channels
            </DaText>
            <DaStatusPill>Gateway Active</DaStatusPill>
          </Inline>
          <Grid className="grid-cols-2 text-xs" gap="sm">
            <DaButton
              href={flow.whatsappHref}
              target="_blank"
              variant="channel"
              size="none"
              fullWidth
              className="gap-1.5 py-1.5 px-2 text-[11px]"
            >
              <DaIcon
                name="message-square"
                size={12}
                className="text-emerald-600"
              />
              <span>WhatsApp</span>
            </DaButton>
            <DaButton
              type="button"
              variant="channelNeutral"
              size="none"
              fullWidth
              onClick={() => flow.setShowPhoneQr((visible) => !visible)}
              className="gap-1.5 py-1.5 px-2 text-[11px]"
            >
              <DaIcon name="qr-code" size={12} className="text-neutral-600" />
              <span>{flow.showPhoneQr ? "Hide QR" : "Phone QR"}</span>
            </DaButton>
          </Grid>

          {flow.showPhoneQr && (
            <DaCard variant="qr" className="rounded-lg p-2.5 text-center animate-in fade-in">
              <Stack gap="sm" className="gap-1.5">
                <DaText variant="bodySm" tag="p" color="soft" className="text-[10px]">
                  Scan with your phone camera to view your authentication code:
                </DaText>
                <Inline justify="center" align="stretch" gap="none" className="py-1">
                  <DaQrCode
                    value={flow.phoneQrValue}
                    alt="Phone OTP QR"
                    size={140}
                    className="w-28 h-28"
                  />
                </Inline>
                <DaText variant="captionMono" tag="span" className="block text-[9px]">
                  Target: {flow.fullPhone}
                </DaText>
              </Stack>
            </DaCard>
          )}
        </Stack>
      </DaCard>

      <div>
        <DaOtpInput
          key={flow.generatedOtp}
          value={flow.otpDigits}
          onChange={flow.handleOtpChange}
          onComplete={flow.verifyOtpCode}
          autoFocus
          className="gap-2 sm:gap-2.5"
          inputClassName="w-9 h-11 sm:w-10 sm:h-12 text-lg"
        />
        {flow.otpError && (
          <DaAlert variant="error" size="sm" className="mt-2.5 animate-in fade-in">
            {flow.otpError}
          </DaAlert>
        )}
      </div>

      <DaButton
        type="button"
        size="md"
        fullWidth
        loading={flow.isVerifying}
        disabled={flow.otpDigits.includes("")}
        onClick={() => flow.verifyOtpCode(flow.otpDigits.join(""))}
      >
        {flow.isVerifying ? (
          "Verifying Passcode..."
        ) : (
          <>
            <DaIcon
              name="shield-check"
              size={16}
              className="text-emerald-400"
            />
            <span>Verify OTP &amp; Sign In</span>
          </>
        )}
      </DaButton>

      <DaActionBar align="between" className="pt-1">
        <div>
          {flow.countdown > 0 ? (
            <DaText size="2xs" color="tertiary">
              Resend available in{" "}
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
              onClick={flow.sendNewOtp}
            >
              <DaIcon name="refresh" size={12} />
              <span>Resend Code</span>
            </DaButton>
          )}
        </div>
        <DaDisclosure
          summary="Dev testing"
          hideMarker
          className="text-[10px] text-neutral-400"
          contentClassName="mt-1"
        >
          <DaCard variant="inset" className="p-1.5">
            <DaButton
              type="button"
              variant="link"
              size="none"
              className="text-[9px] font-bold font-mono underline"
              onClick={flow.autoFillCode}
            >
              Quick-fill test token
            </DaButton>
          </DaCard>
        </DaDisclosure>
      </DaActionBar>
    </Stack>
  );
}
