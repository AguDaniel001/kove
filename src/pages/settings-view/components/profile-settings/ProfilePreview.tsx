import type { AuthUser } from "../../../../types";
import { DaAvatar, DaBadge, DaButton, DaIcon, DaText } from "../../../../components/ui";
import { Inline, Stack } from "@/layout";

interface ProfilePreviewProps {
  currentUser: AuthUser | null;
  roleLabel: string;
  publicName: string;
  username: string;
  bio: string;
  location: string;
  website: string;
  isGuest: boolean;
  onPhotoClick: () => void;
}

export function ProfilePreview({
  currentUser, roleLabel, publicName, username, bio, location, website, isGuest, onPhotoClick,
}: ProfilePreviewProps) {
  return (
    <Stack gap="md" className="rounded-2xl border border-border-soft bg-notice/60 p-4 sm:flex-row sm:items-start">
      <DaAvatar src={currentUser?.avatar} name={publicName || "Guest"} size="xl" />
      <div className="min-w-0 flex-1">
        <Inline gap="sm" className="flex-wrap gap-2">
          <DaText variant="bodyStrong" className="text-text-primary">{publicName.trim() || "Guest User"}</DaText>
          <DaBadge>{roleLabel}</DaBadge>
          {currentUser?.isVerified && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
              <DaIcon name="check-circle" size={11} /> Verified
            </span>
          )}
        </Inline>
        <DaText variant="bodySmall" className="mt-1 font-semibold text-primary">@{username.trim().replace(/^@+/, "") || "username"}</DaText>
        <DaText variant="bodySmall" className="mt-2 leading-relaxed text-text-tertiary">{bio.trim() || "Add a bio so buyers and creators know who you are."}</DaText>
        {(location.trim() || website.trim()) && (
          <Inline gap="sm" className="mt-2 flex-wrap gap-3 text-[11px] text-text-muted">
            {location.trim() && <span className="inline-flex items-center gap-1"><DaIcon name="store" size={11} />{location.trim()}</span>}
            {website.trim() && <span className="inline-flex items-center gap-1"><DaIcon name="external-link" size={11} />{website.trim()}</span>}
          </Inline>
        )}
      </div>
      <DaButton size="sm" variant="secondary" disabled={isGuest} onClick={onPhotoClick}>Change photo</DaButton>
    </Stack>
  );
}
