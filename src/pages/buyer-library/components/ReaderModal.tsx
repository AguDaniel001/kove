import { useState } from "react";
import type { LibraryItem } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { ReaderChapter } from "./reader/ReaderChapter";
import { DaModal } from "../../../components/ui/modal/DaModal";
import { DaModalHeader } from "../../../components/composite";

interface ReaderModalProps {
  item: LibraryItem;
  buyerEmail: string;
  onClose: () => void;
}

export function ReaderModal({ item, buyerEmail, onClose }: ReaderModalProps) {
  const [activeChapter, setActiveChapter] = useState(1);

  return (
    <DaModal
      open
      onClose={onClose}
      labelledBy="reader-title"
      showClose={false}
      size="lg"
      className="max-w-3xl rounded-2xl p-0"
    >
      <Stack
        gap="none"
        className="max-h-[90vh] overflow-hidden bg-notice"
      >
        <DaModalHeader
          eyebrow="KOVE Secure Reader"
          title={item.title}
          titleId="reader-title"
          onClose={onClose}
          closeLabel="Close reader"
          closeTitle="Close reader"
          className="px-6 py-4"
        />

        <Stack
          gap="lg"
          className="p-8 overflow-y-auto flex-1 text-text-primary max-w-2xl mx-auto font-serif"
        >
          <ReaderChapter activeChapter={activeChapter} />
        </Stack>

        <Stack
          gap="md"
          className="bg-white p-4 border-t border-border-soft sm:flex-row items-center justify-between gap-3 text-xs font-sans"
        >
          <Inline gap="sm">
            {[1, 2, 3].map((ch) => (
              <DaButton
                key={ch}
                variant={activeChapter === ch ? "brand" : "muted"}
                size="xs"
                onClick={() => setActiveChapter(ch)}
                className="rounded-md px-3 py-1"
              >
                Ch. {ch}
              </DaButton>
            ))}
          </Inline>

          <DaText
            variant="metaMono"
            tag="div"
            className="text-center text-[10px] sm:text-right"
          >
            <span>DRM: {buyerEmail}</span>
            <DaText variant="metaMono" tag="span" className="mx-1">
              ·
            </DaText>
            <span>LIC-84XA-2026</span>
          </DaText>
        </Stack>
      </Stack>
    </DaModal>
  );
}
