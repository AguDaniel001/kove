import { Apple, Laptop, QrCode, Smartphone } from "lucide-react";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface KoveAppDeviceGridProps {
  isDownloadingApk: boolean;
  copiedAppUrl: boolean;
  onDownloadApk: () => void;
  onCopyLink: () => void;
}

export function KoveAppDeviceGrid({
  isDownloadingApk,
  copiedAppUrl,
  onDownloadApk,
  onCopyLink,
}: KoveAppDeviceGridProps) {
  return (
    <div>
      <DaText
        variant="overline"
        tag="h4"
        color="muted"
        className="mb-3 text-xs font-bold text-neutral-500"
      >
        Step 1: Install the KOVE App for Your Device
      </DaText>

      <Grid gap="md" className="grid-cols-1 gap-3 sm:grid-cols-2">
        <Stack
          gap="md"
          justify="between"
          className="border border-border rounded-2xl p-4 hover:border-neutral-400 transition-all gap-3 bg-white"
        >
          <Inline gap="md" className="gap-3">
            <Inline
              justify="center"
              gap="none"
              className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800"
            >
              <Apple className="w-5 h-5" />
            </Inline>
            <div>
              <DaText variant="itemTitle" tag="div" className="text-xs text-neutral-900">
                Apple iOS
              </DaText>
              <DaText variant="bodySmallMuted" tag="div" className="text-[10px]">
                iPhone, iPad & Mac
              </DaText>
            </div>
          </Inline>
          <DaButton
            size="sm"
            prefixIcon="download"
            onClick={() => window.open("https://apps.apple.com", "_blank")}
            className="w-full rounded-xl py-2 hover:bg-neutral-800"
          >
            Download on App Store
          </DaButton>
        </Stack>

        <Stack
          gap="md"
          justify="between"
          className="border border-border rounded-2xl p-4 hover:border-neutral-400 transition-all gap-3 bg-white"
        >
          <Inline gap="md" className="gap-3">
            <Inline
              justify="center"
              gap="none"
              className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700"
            >
              <Smartphone className="w-5 h-5" />
            </Inline>
            <div>
              <DaText variant="itemTitle" tag="div" className="text-xs text-neutral-900">
                Google Android
              </DaText>
              <DaText variant="bodySmallMuted" tag="div" className="text-[10px]">
                Play Store & Direct APK
              </DaText>
            </div>
          </Inline>
          <DaButton
            variant="brand"
            size="sm"
            prefixIcon="download"
            loading={isDownloadingApk}
            onClick={onDownloadApk}
            className="w-full rounded-xl py-2 shadow-2xs hover:bg-emerald-900"
          >
            {isDownloadingApk ? "Fetching APK..." : "Download APK (v2.4.1)"}
          </DaButton>
        </Stack>

        <Stack
          gap="md"
          justify="between"
          className="border border-border rounded-2xl p-4 hover:border-neutral-400 transition-all gap-3 bg-white"
        >
          <Inline gap="md" className="gap-3">
            <Inline
              justify="center"
              gap="none"
              className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800"
            >
              <Laptop className="w-5 h-5" />
            </Inline>
            <div>
              <DaText variant="itemTitle" tag="div" className="text-xs text-neutral-900">
                Desktop Player
              </DaText>
              <DaText variant="bodySmallMuted" tag="div" className="text-[10px]">
                macOS DMG & Windows EXE
              </DaText>
            </div>
          </Inline>
          <DaButton
            variant="muted"
            size="sm"
            prefixIcon="download"
            onClick={onDownloadApk}
            className="w-full rounded-xl py-2 text-neutral-800 hover:bg-neutral-200"
          >
            Download Desktop Client
          </DaButton>
        </Stack>

        <Stack
          gap="md"
          justify="between"
          className="border border-border rounded-2xl p-4 hover:border-neutral-400 transition-all gap-3 bg-white"
        >
          <Inline gap="md" className="gap-3">
            <Inline
              justify="center"
              gap="none"
              className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800"
            >
              <QrCode className="w-5 h-5" />
            </Inline>
            <div>
              <DaText variant="itemTitle" tag="div" className="text-xs text-neutral-900">
                Mobile QR Sync
              </DaText>
              <DaText variant="bodySmallMuted" tag="div" className="text-[10px]">
                Scan camera to install
              </DaText>
            </div>
          </Inline>
          <DaButton
            variant="muted"
            size="sm"
            prefixIcon={copiedAppUrl ? "check" : "copy"}
            onClick={onCopyLink}
            className={`w-full rounded-xl py-2 hover:bg-neutral-200 ${
              copiedAppUrl
                ? "text-emerald-700"
                : "text-neutral-800"
            }`}
          >
            {copiedAppUrl ? "Link Copied!" : "Copy Install Link"}
          </DaButton>
        </Stack>
      </Grid>
    </div>
  );
}
