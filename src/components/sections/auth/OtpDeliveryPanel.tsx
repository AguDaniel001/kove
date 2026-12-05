import type { ReactNode } from "react";
import { Grid, Inline, Stack } from "@/layout";
import {
  DaButton,
  DaCard,
  DaIcon,
  DaNotice,
  DaQrCode,
  DaStatusPill,
  DaText,
} from "../../ui";

interface OtpDeliveryPanelProps {
  fullPhone: string;
  whatsappHref: string;
  phoneQrValue: string;
  showPhoneQr: boolean;
  onToggleQr: () => void;
  noticeSize?: "sm";
  noticeTitle: string;
  noticeCopy: ReactNode;
  channelTitle: string;
  whatsappLabel: string;
  qrLabel: string;
  qrSize?: number;
  qrDescription: string;
  qrDeviceLabel: string;
  qrPadding: string;
}

export function OtpDeliveryPanel({
  fullPhone,
  whatsappHref,
  phoneQrValue,
  showPhoneQr,
  onToggleQr,
  noticeSize,
  noticeTitle,
  noticeCopy,
  channelTitle,
  whatsappLabel,
  qrLabel,
  qrSize,
  qrDescription,
  qrDeviceLabel,
  qrPadding,
}: OtpDeliveryPanelProps) {
  return (
    <>
      <DaNotice icon="shield-check" size={noticeSize} title={noticeTitle}>
        {noticeCopy}
      </DaNotice>

      <DaCard variant="muted">
        <Stack gap="sm">
          <Inline justify="between" gap="sm">
            <DaText size="2xs" weight="semibold" color="strong">
              {channelTitle}
            </DaText>
            <DaStatusPill>Gateway Active</DaStatusPill>
          </Inline>

          <Grid className="grid-cols-1 sm:grid-cols-2 text-xs" gap="sm">
            <DaButton
              href={whatsappHref}
              target="_blank"
              variant="channel"
              size="none"
              fullWidth
              className="gap-1.5 py-2 px-3"
            >
              <DaIcon
                name="message-square"
                size={14}
                className="text-emerald-600"
              />
              <span>{whatsappLabel}</span>
            </DaButton>

            <DaButton
              type="button"
              variant="channelNeutral"
              size="none"
              fullWidth
              onClick={onToggleQr}
              className="gap-1.5 py-2 px-3"
            >
              <DaIcon name="qr-code" size={14} className="text-neutral-600" />
              <span>{showPhoneQr ? "Hide Phone QR" : qrLabel}</span>
            </DaButton>
          </Grid>

          {showPhoneQr && (
            <DaCard variant="qr" className="text-center animate-in fade-in">
              <Stack gap="sm">
                <DaText variant="bodySm" tag="p" color="soft">
                  {qrDescription}
                </DaText>
                <div className={`flex justify-center ${qrPadding}`}>
                  <DaQrCode
                    value={phoneQrValue}
                    alt="Phone OTP QR"
                    size={qrSize}
                    className={qrSize ? "w-32 h-32" : undefined}
                  />
                </div>
                <DaText variant="captionMono" tag="span" className="block">
                  {qrDeviceLabel}: {fullPhone} · Real-Time Carrier Push
                </DaText>
              </Stack>
            </DaCard>
          )}
        </Stack>
      </DaCard>
    </>
  );
}
