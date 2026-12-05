import { Disc, Play, ShieldCheck } from "lucide-react";
import type { LibraryItem } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface LibraryItemRowProps {
  item: LibraryItem;
  onRead: (item: LibraryItem) => void;
  onWatch: (item: LibraryItem) => void;
  onListen: (item: LibraryItem) => void;
  onDownload: (item: LibraryItem) => void;
}

export function LibraryItemRow({
  item,
  onRead,
  onWatch,
  onListen,
  onDownload,
}: LibraryItemRowProps) {
  const openItem = () => {
    if (item.format === "Course") onWatch(item);
    else if (item.format === "Music") onListen(item);
    else if (item.format === "eBook") onRead(item);
  };

  return (
    <Stack
      gap="md"
      className="bg-white rounded-2xl border border-border-card p-5 shadow-xs sm:flex-row sm:items-center justify-between gap-5 hover:border-neutral-300 transition-all group"
    >
      <Inline
        align="center"
        gap="md"
        onClick={openItem}
        className="cursor-pointer flex-1"
      >
        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 border border-border shrink-0">
          <img
            src={item.coverImage}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {item.format === "Course" && (
            <Inline
              justify="center"
              gap="none"
              className="absolute inset-0 bg-black/30 text-white"
            >
              <Play className="w-5 h-5 fill-current" />
            </Inline>
          )}
          {item.format === "Music" && (
            <Inline
              justify="center"
              gap="none"
              className="absolute inset-0 bg-black/40 text-white"
            >
              <Disc className="w-5 h-5 text-emerald-400" />
            </Inline>
          )}
        </div>

        <div>
          <DaText variant="bodySmall" tag="div" color="muted" className="font-medium">
            {item.format} · Purchased on {item.purchasedDate}
          </DaText>
          <DaText
            variant="itemTitle"
            className="mt-0.5 text-sm transition-colors group-hover:text-primary sm:text-base"
          >
            {item.title}
          </DaText>
          <Inline gap="sm" className="mt-1 text-xs text-neutral-500">
            <DaText variant="metaMono" tag="span" className="text-[11px]">
              {item.fileSize}
            </DaText>
            <DaText variant="metaSm" tag="span" color="soft">
              ·
            </DaText>
            <DaText
              variant="metaSm"
              tag="span"
              color="success"
              className="flex items-center gap-0.5 text-[11px] font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified License</span>
            </DaText>
          </Inline>
        </div>
      </Inline>

      <Inline gap="sm" className="gap-2.5 self-end sm:self-center">
        {item.format === "eBook" ? (
          <>
            <DaButton
              size="sm"
              prefixIcon="book-open"
              onClick={() => onRead(item)}
              className="rounded-lg px-4 py-2 shadow-xs"
            >
              Read Online
            </DaButton>
            <DownloadButton onClick={() => onDownload(item)} />
          </>
        ) : item.format === "Course" ? (
          <>
            <DaButton
              size="sm"
              prefixIcon="play"
              onClick={() => onWatch(item)}
              className="rounded-lg px-4 py-2 shadow-xs"
            >
              Watch Stream
            </DaButton>
            <DownloadButton onClick={() => onDownload(item)} />
          </>
        ) : item.format === "Music" ? (
          <>
            <DaButton
              size="sm"
              prefixIcon="disc"
              onClick={() => onListen(item)}
              className="rounded-lg px-4 py-2 shadow-xs"
            >
              Play Album
            </DaButton>
            <DownloadButton onClick={() => onDownload(item)} />
          </>
        ) : (
          <>
            <DaButton
              size="sm"
              prefixIcon="external-link"
              onClick={() =>
                alert(
                  `Opening Notion Workspace link: Duplicate template to your workspace.`,
                )
              }
              className="rounded-lg px-4 py-2 shadow-xs"
            >
              Open Template
            </DaButton>
            <DownloadButton onClick={() => onDownload(item)} />
          </>
        )}
      </Inline>
    </Stack>
  );
}

function DownloadButton({ onClick }: { onClick: () => void }) {
  return (
    <DaButton
      variant="secondary"
      size="sm"
      prefixIcon="download"
      onClick={onClick}
      title="Download via KOVE App"
      className="rounded-lg px-3.5 py-2 font-semibold text-neutral-700 shadow-2xs"
    >
      Download
    </DaButton>
  );
}
