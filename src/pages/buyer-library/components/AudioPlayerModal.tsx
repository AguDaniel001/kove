import { useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { LibraryItem } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { AudioTrackList } from "./audio-player/AudioTrackList";
import { DaModal } from "../../../components/ui/modal/DaModal";

interface AudioPlayerModalProps {
  item: LibraryItem;
  buyerEmail: string;
  onDownloadInApp: (item: LibraryItem) => void;
  onClose: () => void;
}

export function AudioPlayerModal({
  item,
  buyerEmail,
  onDownloadInApp,
  onClose,
}: AudioPlayerModalProps) {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeAudioTrack = item.tracks?.[activeTrackIndex];
  const activeAudioUrl =
    activeAudioTrack?.audioUrl ||
    item.audioUrl ||
    "https://cdn.freesound.org/previews/612/612610_5674468-lq.mp3";

  return (
    <DaModal
      open
      onClose={onClose}
      ariaLabel={`${item.title} audio player`}
      showClose={false}
      size="lg"
      overlayClassName="bg-black/80 backdrop-blur-md"
      className="max-w-4xl rounded-2xl p-0"
    >
      <Stack
        gap="none"
        className="bg-cta rounded-2xl max-w-4xl w-full border border-neutral-800 shadow-2xl overflow-hidden md:flex-row max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-white"
      >
        <Stack
          gap="none"
          justify="between"
          className="flex-1 bg-gradient-to-b from-neutral-900 via-surface-ink to-neutral-950 p-6 border-b md:border-b-0 md:border-r border-neutral-800"
        >
          <Inline justify="between" gap="none">
            <DaText
              variant="overline"
              tag="span"
              color="success"
              className="rounded border border-emerald-800/40 bg-emerald-950/60 px-2 py-0.5 text-emerald-400"
            >
              Lossless Master Stream
            </DaText>
            <DaButton
              iconOnly
              icon="close"
              label="Close player"
              title="Close player"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-neutral-400 hover:bg-transparent hover:text-white md:hidden"
            />
          </Inline>

          <Stack gap="none" align="center" className="my-6">
            <div className="relative group">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-2xl border border-neutral-700/60 relative z-10 bg-neutral-900">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <Inline
                justify="center"
                gap="none"
                className="absolute top-2 -right-6 w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-neutral-950 border border-neutral-700 -z-0 opacity-80 shadow-xl hidden sm:flex"
              >
                <Inline
                  justify="center"
                  gap="none"
                  className="w-20 h-20 rounded-full border border-neutral-600/40"
                >
                  <Inline
                    justify="center"
                    gap="none"
                    className="w-8 h-8 rounded-full bg-emerald-900/60 border border-emerald-500/30"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-cta" />
                  </Inline>
                </Inline>
              </Inline>
            </div>

            <div className="mt-5 text-center px-4">
              <DaText
                variant="itemTitleLg"
                tag="h3"
                color="white"
                className="text-base sm:text-lg"
              >
                {activeAudioTrack?.title || item.title}
              </DaText>
              <DaText variant="bodyMuted" className="mt-1">
                {item.title} · Track {activeTrackIndex + 1} of{" "}
                {item.tracks?.length || 1}
              </DaText>
            </div>
          </Stack>

          <Stack gap="md" className="gap-3">
            <audio
              ref={audioRef}
              key={activeAudioUrl}
              src={activeAudioUrl}
              controls
              autoPlay
              className="w-full h-10 accent-emerald-500 rounded-lg filter invert hue-rotate-180"
            />

            <Inline
              justify="between"
              gap="none"
              className="text-[11px] text-neutral-400 pt-1"
            >
              <DaText
                variant="metaMono"
                tag="span"
                className="flex items-center gap-1.5 text-[10px]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>DRM Watermarked: {buyerEmail}</span>
              </DaText>
              <DaText
                variant="metaMono"
                tag="span"
                className="text-[10px] text-neutral-500"
              >
                FLAC / 24-bit 48kHz
              </DaText>
            </Inline>
          </Stack>
        </Stack>

        <AudioTrackList
          item={item}
          activeTrackIndex={activeTrackIndex}
          onSelectTrack={(index) => {
            setActiveTrackIndex(index);
            if (audioRef.current) {
              audioRef.current.currentTime = 0;
              audioRef.current.play();
            }
          }}
          onDownloadInApp={() => {
            onDownloadInApp(item);
            onClose();
          }}
          onClose={onClose}
        />
      </Stack>
    </DaModal>
  );
}
