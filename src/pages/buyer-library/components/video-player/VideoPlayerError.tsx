import { AlertCircle } from "lucide-react";
import { Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";

interface VideoPlayerErrorProps {
  onPlayBackup: () => void;
}

export function VideoPlayerError({ onPlayBackup }: VideoPlayerErrorProps) {
  return (
    <Stack
      gap="md"
      align="center"
      justify="center"
      className="absolute inset-0 z-20 bg-neutral-900/95 p-6 text-center gap-3"
    >
      <AlertCircle className="mx-auto h-10 w-10 text-amber-400" />
      <div>
        <DaText variant="itemTitle" className="text-sm text-white">
          Stream File Relocated
        </DaText>
        <DaText variant="bodyMuted" className="mx-auto mt-1 max-w-md">
          The creator&apos;s uploaded session file has expired or was not found.
          Switch to the cloud backup stream to watch this masterclass.
        </DaText>
      </div>
      <DaButton
        variant="brand"
        size="sm"
        onClick={onPlayBackup}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-white shadow-xs hover:bg-emerald-500"
      >
        Play Cloud Backup Stream
      </DaButton>
    </Stack>
  );
}
