import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import type { LibraryItem } from "../../../types";
import { downloadKoveAppApk } from "../../../utils/downloader";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { KoveAppHeader } from "./kove-app/KoveAppHeader";
import { KoveAppDownloadContent } from "./kove-app/KoveAppDownloadContent";
import { DaModal } from "../../../components/ui/modal/DaModal";

interface KoveAppModalProps {
  selectedItem: LibraryItem | null;
  buyerEmail: string;
  onClose: () => void;
}

export function KoveAppModal({
  selectedItem,
  buyerEmail,
  onClose,
}: KoveAppModalProps) {
  const [deepLinkStatus, setDeepLinkStatus] = useState<
    "idle" | "opening" | "connected"
  >("idle");
  const [copiedAppUrl, setCopiedAppUrl] = useState(false);
  const [isDownloadingApk, setIsDownloadingApk] = useState(false);
  const [downloadToast, setDownloadToast] = useState<{
    title: string;
    filename: string;
  } | null>(null);

  const handleDeepLinkOpen = (item?: LibraryItem | null) => {
    const targetItem = item || selectedItem;
    setDeepLinkStatus("opening");
    const deepLinkUrl = `kove://library/item-${targetItem?.id || "all"}?action=download&auth=${encodeURIComponent(buyerEmail)}`;
    try {
      window.location.href = deepLinkUrl;
    } catch {
      // In web sandbox fallback gracefully
    }
    setTimeout(() => setDeepLinkStatus("connected"), 1200);
  };

  const handleDownloadApk = async () => {
    try {
      setIsDownloadingApk(true);
      const res = await downloadKoveAppApk();
      setDownloadToast({
        title: "KOVE App APK (v2.4.1)",
        filename: res.filename,
      });
      setTimeout(() => setDownloadToast(null), 4000);
    } finally {
      setIsDownloadingApk(false);
    }
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("https://kove.network/app/download");
    }
    setCopiedAppUrl(true);
    setTimeout(() => setCopiedAppUrl(false), 2500);
  };

  return (
    <>
      <DaModal
        open
        onClose={onClose}
        ariaLabel="Download in the KOVE App"
        showClose={false}
        size="lg"
        className="my-auto max-w-2xl overflow-hidden rounded-3xl p-0"
      >
          <KoveAppHeader onClose={onClose} />

          <KoveAppDownloadContent
            selectedItem={selectedItem}
            buyerEmail={buyerEmail}
            deepLinkStatus={deepLinkStatus}
            isDownloadingApk={isDownloadingApk}
            copiedAppUrl={copiedAppUrl}
            onDeepLinkOpen={handleDeepLinkOpen}
            onDownloadApk={handleDownloadApk}
            onCopyLink={handleCopyLink}
          />

          <Stack
            gap="md"
            className="bg-notice px-6 py-4 border-t border-border-soft sm:flex-row items-center justify-between gap-3 text-xs"
          >
            <DaText variant="metaSm" tag="span" className="text-[11px]">
              Web access supports live streaming anytime · Downloads remain in
              KOVE App.
            </DaText>
            <DaButton
              variant="secondary"
              size="sm"
              onClick={onClose}
              className="rounded-xl px-4 py-2 font-semibold text-neutral-700"
            >
              Close & Return to Web Stream
            </DaButton>
          </Stack>
      </DaModal>

      {downloadToast && (
        <Inline
          gap="md"
          className="fixed bottom-6 right-6 z-50 bg-cta text-white px-5 py-4 rounded-2xl shadow-2xl border border-neutral-700 gap-3.5 animate-in slide-in-from-bottom-4 duration-200"
        >
          <Inline
            justify="center"
            gap="none"
            className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 border border-emerald-500/30"
          >
            <CheckCircle2 className="w-4 h-4" />
          </Inline>
          <div>
            <DaText variant="itemTitle" tag="div" className="text-xs text-white">
              File Downloaded Successfully
            </DaText>
            <DaText
              variant="metaMono"
              tag="div"
              className="mt-0.5 max-w-sm truncate text-[11px] text-neutral-300"
            >
              {downloadToast.filename}
            </DaText>
            <DaText
              variant="metaSm"
              tag="span"
              color="success"
              className="mt-1 flex items-center gap-1 text-[10px]"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Cryptographic Social DRM stamped for {buyerEmail}</span>
            </DaText>
          </div>
        </Inline>
      )}
    </>
  );
}
