import type { AuthUser } from "../../../types";
import {
  DaButton,
  DaInput,
  DaText,
} from "../../../components/ui";
import { Grid, Stack } from "@/layout";
import { ProfilePreview } from "./profile-settings/ProfilePreview";

interface ProfileSettingsSectionProps {
  currentUser: AuthUser | null;
  roleLabel: string;
  isGuest: boolean;
  publicName: string;
  username: string;
  bio: string;
  location: string;
  website: string;
  onPublicNameChange: (value: string) => void;
  onUsernameChange: (value: string) => void;
  onBioChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onWebsiteChange: (value: string) => void;
  onReset: () => void;
  onSave: () => void;
  showToast: (message: string) => void;
}

export function ProfileSettingsSection({
  currentUser,
  roleLabel,
  isGuest,
  publicName,
  username,
  bio,
  location,
  website,
  onPublicNameChange,
  onUsernameChange,
  onBioChange,
  onLocationChange,
  onWebsiteChange,
  onReset,
  onSave,
  showToast,
}: ProfileSettingsSectionProps) {
  return (
    <>
      <div className="border-b border-border-soft p-5 sm:p-6">
        <DaText variant="sectionTitle" tag="h2" className="text-text-primary">Profile Settings</DaText>
        <DaText variant="bodySmall" className="mt-1 text-text-tertiary">
          This is your public profile. Buyers and creators see these details on
          your storefront and affiliate applications.
        </DaText>
      </div>

      <Stack gap="lg" className="p-5 sm:p-6">
        <ProfilePreview
          currentUser={currentUser}
          roleLabel={roleLabel}
          publicName={publicName}
          username={username}
          bio={bio}
          location={location}
          website={website}
          isGuest={isGuest}
          onPhotoClick={() => showToast("Profile photo uploads are coming soon.")}
        />

        <Grid gap="md" className="grid-cols-1 gap-5 sm:grid-cols-2">
          <DaInput
            label="Display name"
            prefixIcon="user"
            value={publicName}
            onChange={(event) => onPublicNameChange(event.target.value)}
            placeholder="How your name appears publicly"
            maxLength={60}
            disabled={isGuest}
          />
          <DaInput
            label="Username"
            prefixIcon="user"
            value={username}
            onChange={(event) =>
              onUsernameChange(
                event.target.value
                  .replace(/^@+/, "")
                  .replace(/[^a-zA-Z0-9_]/g, ""),
              )
            }
            placeholder="your_username"
            helperText={`kove.store/@${
              username.trim().replace(/^@+/, "") || "username"
            }`}
            maxLength={30}
            disabled={isGuest}
          />

          <DaInput
            label="Bio"
            value={bio}
            onChange={(event) => onBioChange(event.target.value)}
            placeholder="Tell buyers and creators about yourself, your audience, and what you promote."
            helperText={`${bio.length}/240 characters`}
            maxLength={240}
            disabled={isGuest}
            containerClassName="sm:col-span-2"
          />

          <DaInput
            label="Location"
            prefixIcon="store"
            value={location}
            onChange={(event) => onLocationChange(event.target.value)}
            placeholder="Lagos, Nigeria"
            maxLength={60}
            disabled={isGuest}
          />
          <DaInput
            label="Website"
            type="url"
            prefixIcon="external-link"
            value={website}
            onChange={(event) => onWebsiteChange(event.target.value)}
            placeholder="https://yoursite.com"
            disabled={isGuest}
          />
        </Grid>
      </Stack>

      <Stack
        gap="sm"
        className="flex-col-reverse border-t border-border-soft bg-notice/50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6"
      >
        <DaButton variant="secondary" size="sm" onClick={onReset}>
          Discard
        </DaButton>
        <DaButton size="sm" onClick={onSave}>
          Save profile
        </DaButton>
      </Stack>
    </>
  );
}
