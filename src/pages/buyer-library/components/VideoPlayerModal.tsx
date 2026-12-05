import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { LibraryItem } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { VideoCurriculum } from "./video-player/VideoCurriculum";
import { VideoPlayerError } from "./video-player/VideoPlayerError";
import { DaModal } from "../../../components/ui/modal/DaModal";

interface VideoPlayerModalProps {
  item: LibraryItem;
  buyerEmail: string;
  onClose: () => void;
}

export function VideoPlayerModal({
  item,
  buyerEmail,
  onClose,
}: VideoPlayerModalProps) {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const currentLesson = item.lessons?.[activeLessonIndex];
  const activeVideoUrl =
    currentLesson?.videoUrl ||
    item.videoUrl ||
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

  useEffect(() => {
    setVideoError(false);
  }, [activeLessonIndex, item]);

  const handleNextLesson = () => {
    if (item.lessons && activeLessonIndex < item.lessons.length - 1) {
      setActiveLessonIndex(activeLessonIndex + 1);
    }
  };

  return (
    <DaModal
      open
      onClose={onClose}
      ariaLabel={`${item.title} video player`}
      showClose={false}
      size="lg"
      overlayClassName="bg-black/80 backdrop-blur-md"
      className="max-w-5xl rounded-2xl p-0"
    >
      <Stack
        gap="none"
        className="bg-cta rounded-2xl max-w-5xl w-full border border-neutral-800 shadow-2xl overflow-hidden lg:flex-row max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-white"
      >
        <Stack gap="none" justify="between" className="flex-1 bg-black relative">
          <Inline
            justify="between"
            gap="none"
            className="p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10"
          >
            <Inline gap="sm" className="gap-2.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <DaText
                variant="metaStrong"
                tag="span"
                color="white"
                className="max-w-sm truncate text-xs sm:max-w-md"
              >
                {item.title} — {currentLesson?.title || "Lesson Stream"}
              </DaText>
            </Inline>
            <Inline gap="sm">
              <DaText
                variant="metaMono"
                tag="span"
                color="white"
                className="rounded border border-emerald-600/30 bg-primary px-2 py-0.5 text-[10px] font-medium"
              >
                1080p Stream
              </DaText>
              <DaButton
                iconOnly
                icon="close"
                label="Close player"
                title="Close player"
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-neutral-400 hover:bg-transparent hover:text-white lg:hidden"
              />
            </Inline>
          </Inline>

          <Inline
            justify="center"
            gap="none"
            className="relative flex-1 min-h-[260px] sm:min-h-[380px] bg-neutral-950"
          >
            <video
              ref={videoRef}
              key={activeVideoUrl}
              src={activeVideoUrl}
              controls
              autoPlay
              playsInline
              preload="auto"
              onError={() => setVideoError(true)}
              className="w-full h-full max-h-[55vh] lg:max-h-[70vh] object-contain"
            />

            <DaText
              variant="metaMono"
              tag="div"
              className="pointer-events-none absolute right-4 top-12 select-none rounded border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] tracking-wider text-white/50 backdrop-blur-xs"
            >
              LIC: {buyerEmail} · DRM PROTECTED
            </DaText>

            {videoError && (
              <VideoPlayerError
                onPlayBackup={() => {
                  setVideoError(false);
                  if (videoRef.current) {
                    videoRef.current.src =
                      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
                    videoRef.current.play();
                  }
                }}
              />
            )}
          </Inline>

          <Inline
            justify="between"
            gap="none"
            className="px-4 py-2.5 bg-neutral-900/90 border-t border-neutral-800 text-[11px] text-neutral-400"
          >
            <Inline as="span" gap="sm" className="gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <DaText variant="metaSm" tag="span">
                Licensed to {buyerEmail}
              </DaText>
            </Inline>

            <Inline gap="md" className="gap-3">
              {item.lessons &&
                activeLessonIndex < item.lessons.length - 1 && (
                  <DaButton
                    variant="ghost"
                    size="none"
                    suffixIcon="skip-forward"
                    onClick={handleNextLesson}
                    className="font-semibold text-white hover:bg-transparent hover:text-emerald-400"
                  >
                    Next Lesson
                  </DaButton>
                )}
            </Inline>
          </Inline>
        </Stack>

        <VideoCurriculum
          item={item}
          activeLessonIndex={activeLessonIndex}
          onSelectLesson={(index) => {
            setActiveLessonIndex(index);
            setVideoError(false);
            if (videoRef.current) {
              videoRef.current.currentTime = 0;
              videoRef.current.play();
            }
          }}
          onClose={onClose}
        />
      </Stack>
    </DaModal>
  );
}
