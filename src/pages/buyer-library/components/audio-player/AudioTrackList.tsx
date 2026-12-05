import { Disc, Music as MusicIcon } from "lucide-react";
import type { LibraryItem } from "../../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";

interface AudioTrackListProps {
  item: LibraryItem;
  activeTrackIndex: number;
  onSelectTrack: (index: number) => void;
  onDownloadInApp: () => void;
  onClose: () => void;
}

export function AudioTrackList({
  item,
  activeTrackIndex,
  onSelectTrack,
  onDownloadInApp,
  onClose,
}: AudioTrackListProps) {
  const tracks = item.tracks || [{ title: `${item.title} — Full Album Stream`, duration: "42:15" }];
  return (
    <Stack gap="none" justify="between" className="w-full bg-surface-ink p-5 md:w-80">
      <div>
        <Inline justify="between" gap="none" className="border-b border-neutral-800 pb-3">
          <div>
            <DaText variant="overline" tag="h4" color="white" className="flex items-center gap-1.5 text-xs font-bold text-white">
              <MusicIcon className="h-3.5 w-3.5 text-emerald-400" />
              <span>Tracklist</span>
            </DaText>
            <DaText variant="metaSm" tag="span">{tracks.length} Tracks · Master Audio</DaText>
          </div>
          <DaButton iconOnly icon="close" label="Close player" title="Close player" variant="ghost" size="sm" onClick={onClose} className="text-neutral-400 hover:bg-transparent hover:text-white" />
        </Inline>
        <div className="mt-3 max-h-[35vh] divide-y divide-neutral-800/60 overflow-y-auto pr-1 md:max-h-[55vh]">
          {tracks.map((track, index) => {
            const active = activeTrackIndex === index;
            return (
              <DaButton key={index} variant="ghost" size="none" onClick={() => onSelectTrack(index)}
                className={`my-1 flex w-full items-center justify-between whitespace-normal rounded-xl p-2.5 text-left text-xs ${
                  active ? "bg-primary font-semibold text-white ring-1 ring-emerald-500/50 hover:bg-primary" : "text-neutral-300 hover:bg-neutral-800/70 hover:text-white"
                }`}
              >
                <Inline gap="sm" className="gap-2.5 truncate pr-2">
                  <Inline justify="center" gap="none" className={`h-6 w-6 shrink-0 rounded-full text-[10px] ${active ? "bg-emerald-400 font-bold text-text-primary" : "bg-neutral-800 text-neutral-400"}`}>
                    {active ? <Disc className="h-3 w-3 animate-spin text-text-primary" /> : index + 1}
                  </Inline>
                  <DaText variant="emphasis" tag="span" className="block truncate">{track.title}</DaText>
                </Inline>
                <DaText variant="metaMono" tag="span" className="shrink-0 text-[10px]">{track.duration}</DaText>
              </DaButton>
            );
          })}
        </div>
      </div>
      <Inline justify="between" gap="sm" className="border-t border-neutral-800 pt-4">
        <DaButton variant="brand" size="xs" prefixIcon="smartphone" onClick={onDownloadInApp} className="flex-1 rounded-lg py-2 text-white hover:bg-emerald-800">Download Master Files in KOVE App</DaButton>
        <DaButton variant="muted" size="xs" onClick={onClose} className="rounded-lg bg-neutral-800 px-3.5 py-2 text-neutral-300 hover:bg-neutral-700 hover:text-white">Close</DaButton>
      </Inline>
    </Stack>
  );
}
