import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import type { LibraryItem } from "../../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";
import { KoveAppDeviceGrid } from "../KoveAppDeviceGrid";

interface KoveAppDownloadContentProps {
  selectedItem: LibraryItem | null;
  buyerEmail: string;
  deepLinkStatus: "idle" | "opening" | "connected";
  isDownloadingApk: boolean;
  copiedAppUrl: boolean;
  onDeepLinkOpen: (item?: LibraryItem | null) => void;
  onDownloadApk: () => void;
  onCopyLink: () => void;
}

export function KoveAppDownloadContent({
  selectedItem,
  buyerEmail,
  deepLinkStatus,
  isDownloadingApk,
  copiedAppUrl,
  onDeepLinkOpen,
  onDownloadApk,
  onCopyLink,
}: KoveAppDownloadContentProps) {
  return (
          <Stack gap="md" className="p-6 gap-5 max-h-[78vh] overflow-y-auto">
            {selectedItem && (
              <Inline
                justify="between"
                gap="md"
                className="bg-notice rounded-2xl border border-border-card p-4"
              >
                <Inline gap="md" className="gap-3.5">
                  <img
                    src={selectedItem.coverImage}
                    alt={selectedItem.title}
                    className="w-14 h-14 rounded-xl object-cover border border-border shrink-0"
                  />
                  <div>
                    <DaText
                      variant="overline"
                      tag="span"
                      color="muted"
                      className="text-[10px] font-semibold text-neutral-500"
                    >
                      {selectedItem.format} · {selectedItem.fileSize}
                    </DaText>
                    <DaText variant="itemTitle" className="line-clamp-1 text-sm">
                      {selectedItem.title}
                    </DaText>
                    <DaText
                      variant="metaSm"
                      tag="span"
                      color="success"
                      className="mt-0.5 flex items-center gap-1 text-[11px]"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Licensed to {buyerEmail} · Ready to sync</span>
                    </DaText>
                  </div>
                </Inline>
              </Inline>
            )}

            <Inline
              align="start"
              gap="md"
              className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200/80 gap-3"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <Stack gap="xs" className="text-xs text-emerald-950">
                <DaText variant="bodyStrong" color="success" className="text-emerald-900">
                  Why are file downloads separated into the KOVE App?
                </DaText>
                <DaText variant="bodyMuted" className="leading-relaxed text-neutral-600">
                  Direct browser file downloads are disabled to protect
                  creators against pirated distributions. The KOVE App provides
                  encrypted local sandbox storage, background offline audio &
                  video playback, and cryptographic social DRM stamps.
                </DaText>
              </Stack>
            </Inline>

            <Stack
              gap="md"
              className="p-4 rounded-2xl bg-neutral-900 text-white items-start sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
            >
              <div>
                <DaText
                  variant="metaStrong"
                  tag="span"
                  color="white"
                  className="flex items-center gap-1.5 text-xs font-bold"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Already installed the KOVE App?</span>
                </DaText>
                <DaText variant="bodySmall" className="mt-0.5 text-[11px]">
                  Launch the app directly to start your encrypted download
                  instantly.
                </DaText>
              </div>

              <DaButton
                variant="brand"
                size="xs"
                prefixIcon="external-link"
                onClick={() => onDeepLinkOpen(selectedItem)}
                className="shrink-0 rounded-xl bg-emerald-500 py-2 text-text-primary shadow-xs hover:bg-emerald-400"
              >
                {deepLinkStatus === "opening"
                  ? "Connecting to App..."
                  : deepLinkStatus === "connected"
                    ? "App Launched ✓"
                    : "Open in KOVE App"}
              </DaButton>
            </Stack>

            {deepLinkStatus === "connected" && (
              <DaText
                variant="bodySmall"
                tag="span"
                color="success"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 animate-in fade-in duration-150"
              >
                <DaText variant="emphasis" tag="span" color="success" className="shrink-0">
                  ✓
                </DaText>
                <span>
                  Sent download token for{" "}
                  <strong>{selectedItem?.title}</strong> to your local KOVE App.
                  Download will resume in your app vault.
                </span>
              </DaText>
            )}

            <KoveAppDeviceGrid
              isDownloadingApk={isDownloadingApk}
              copiedAppUrl={copiedAppUrl}
              onDownloadApk={onDownloadApk}
              onCopyLink={onCopyLink}
            />
          </Stack>
  );
}
