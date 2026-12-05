import { Play } from "lucide-react";
import type { LibraryItem } from "../../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";

interface VideoCurriculumProps {
  item: LibraryItem;
  activeLessonIndex: number;
  onSelectLesson: (index: number) => void;
  onClose: () => void;
}

export function VideoCurriculum({
  item,
  activeLessonIndex,
  onSelectLesson,
  onClose,
}: VideoCurriculumProps) {
  const lessons = item.lessons || [
    { title: `${item.title} — Main Masterclass`, duration: "18:45" },
  ];

  return (
    <Stack
      gap="none"
      justify="between"
      className="w-full border-t border-neutral-800 bg-surface-ink p-4 lg:w-84 lg:border-t-0 lg:border-l"
    >
      <div>
        <Inline justify="between" gap="none" className="border-b border-neutral-800 pb-3">
          <div>
            <DaText variant="overline" tag="h4" color="white" className="text-xs font-bold text-white">
              Course Curriculum
            </DaText>
            <DaText variant="metaSm" tag="span">
              {lessons.length} Modules · Verified Stream
            </DaText>
          </div>
          <DaButton iconOnly icon="close" label="Close player" title="Close player" variant="ghost" size="sm" onClick={onClose} className="text-neutral-400 hover:bg-transparent hover:text-white" />
        </Inline>
        <div className="mt-3 max-h-[38vh] divide-y divide-neutral-800/60 overflow-y-auto pr-1 lg:max-h-[60vh]">
          {lessons.map((lesson, index) => {
            const active = activeLessonIndex === index;
            return (
              <DaButton
                key={index}
                variant="ghost"
                size="none"
                onClick={() => onSelectLesson(index)}
                className={`my-1 flex w-full items-center justify-between whitespace-normal rounded-xl p-3 text-left text-xs ${
                  active
                    ? "bg-primary font-semibold text-white ring-1 ring-emerald-500/50 hover:bg-primary"
                    : "text-neutral-300 hover:bg-neutral-800/70 hover:text-white"
                }`}
              >
                <Inline gap="sm" className="gap-2.5 truncate pr-2">
                  <Inline justify="center" gap="none" className={`h-6 w-6 shrink-0 rounded-full text-[10px] ${active ? "bg-emerald-400 font-bold text-text-primary" : "bg-neutral-800 text-neutral-400"}`}>
                    {active ? <Play className="ml-0.5 h-3 w-3 fill-current" /> : index + 1}
                  </Inline>
                  <div className="truncate">
                    <DaText variant="metaSm" tag="span" className="block font-normal">Lesson {index + 1}</DaText>
                    <DaText variant="emphasis" tag="span" className="block truncate">{lesson.title}</DaText>
                  </div>
                </Inline>
                <DaText variant="metaMono" tag="span" className="shrink-0 text-[10px]">{lesson.duration}</DaText>
              </DaButton>
            );
          })}
        </div>
      </div>
      <Inline justify="between" gap="none" className="border-t border-neutral-800 pt-3 text-xs">
        <DaText variant="metaMono" tag="span" className="text-[10px]">HLS / DRM Encrypted</DaText>
        <DaButton variant="muted" size="xs" onClick={onClose} className="rounded-lg bg-neutral-800 px-3.5 py-1.5 text-white hover:bg-neutral-700">Exit Player</DaButton>
      </Inline>
    </Stack>
  );
}
