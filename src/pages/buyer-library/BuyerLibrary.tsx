import React, { useState } from "react";
import type { AuthUser, LibraryItem, ViewMode } from "../../types";
import { Container, Inline, Stack } from "@/layout";
import { DaButton } from "../../components/ui";
import { LibraryHeader } from "./components/LibraryHeader";
import { LibraryItemRow } from "./components/LibraryItemRow";
import { ReaderModal } from "./components/ReaderModal";
import { VideoPlayerModal } from "./components/VideoPlayerModal";
import { AudioPlayerModal } from "./components/AudioPlayerModal";
import { KoveAppModal } from "./components/KoveAppModal";

interface BuyerLibraryProps {
  items: LibraryItem[];
  onNavigate: (view: ViewMode) => void;
  buyerEmail?: string;
  currentUser: AuthUser | null;
  onSignOut: () => void;
  workspace?: "creator" | "affiliate";
}

const filters = ["All", "Courses", "Music", "eBooks", "Templates"] as const;
type LibraryFilter = (typeof filters)[number];

export const BuyerLibrary: React.FC<BuyerLibraryProps> = ({
  items,
  onNavigate,
  buyerEmail = "john.doe@gmail.com",
  currentUser,
  onSignOut,
  workspace = "creator",
}) => {
  const [selectedFilter, setSelectedFilter] = useState<LibraryFilter>("All");
  const [readingItem, setReadingItem] = useState<LibraryItem | null>(null);
  const [watchingItem, setWatchingItem] = useState<LibraryItem | null>(null);
  const [listeningItem, setListeningItem] = useState<LibraryItem | null>(null);
  const [showKoveAppModal, setShowKoveAppModal] = useState(false);
  const [selectedDownloadItem, setSelectedDownloadItem] =
    useState<LibraryItem | null>(null);

  const handleOpenKoveAppModal = (item?: LibraryItem) => {
    setSelectedDownloadItem(item || items[0] || null);
    setShowKoveAppModal(true);
  };

  const filteredItems = items.filter((item) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Courses") return item.format === "Course";
    if (selectedFilter === "Music") return item.format === "Music";
    if (selectedFilter === "eBooks") return item.format === "eBook";
    if (selectedFilter === "Templates") return item.format === "Templates";
    return true;
  });

  return (
    <div className="flex-1 bg-canvas min-h-full text-text-primary">
      <LibraryHeader
        currentUser={currentUser}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
        workspace={workspace}
      />

      <Container size="narrow" className="px-4 sm:px-6 py-8">
        <Stack gap="xl">
          <Inline
            gap="sm"
            className="border-b border-border-soft pb-3 text-xs font-semibold overflow-x-auto"
          >
            {filters.map((tab) => (
              <DaButton
                key={tab}
                variant={selectedFilter === tab ? "tabActive" : "tab"}
                size="sm"
                onClick={() => setSelectedFilter(tab)}
                className="whitespace-nowrap rounded-lg px-3.5 py-1.5 shadow-2xs"
              >
                {tab}
              </DaButton>
            ))}
          </Inline>

          <Stack gap="md">
            {filteredItems.map((item) => (
              <LibraryItemRow
                key={item.id}
                item={item}
                onRead={setReadingItem}
                onWatch={setWatchingItem}
                onListen={setListeningItem}
                onDownload={handleOpenKoveAppModal}
              />
            ))}
          </Stack>
        </Stack>
      </Container>

      {readingItem && (
        <ReaderModal
          item={readingItem}
          buyerEmail={buyerEmail}
          onClose={() => setReadingItem(null)}
        />
      )}

      {watchingItem && (
        <VideoPlayerModal
          item={watchingItem}
          buyerEmail={buyerEmail}
          onClose={() => setWatchingItem(null)}
        />
      )}

      {listeningItem && (
        <AudioPlayerModal
          item={listeningItem}
          buyerEmail={buyerEmail}
          onDownloadInApp={handleOpenKoveAppModal}
          onClose={() => setListeningItem(null)}
        />
      )}

      {showKoveAppModal && (
        <KoveAppModal
          selectedItem={selectedDownloadItem}
          buyerEmail={buyerEmail}
          onClose={() => setShowKoveAppModal(false)}
        />
      )}
    </div>
  );
};
