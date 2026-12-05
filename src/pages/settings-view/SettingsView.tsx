import type { AuthUser, ThemeMode, ViewMode } from "../../types";
import { DaButton, DaIcon, DaText } from "../../components/ui";
import { Container, Grid, Inline, Stack } from "@/layout";
import { SettingsHeader } from "./components/SettingsHeader";
import { SettingsSidebar } from "./components/SettingsSidebar";
import { AccountSection } from "./components/AccountSection";
import { ProfileSettingsSection } from "./components/ProfileSettingsSection";
import { PreferencesSection } from "./components/PreferencesSection";
import type { SettingsTab } from "./settings.data";
import { useSettingsState } from "./useSettingsState";

interface SettingsViewProps {
  currentUser: AuthUser | null;
  workspace: "creator" | "affiliate";
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
  onUpdateProfile: (updates: Partial<AuthUser>) => void;
  showToast: (message: string) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  initialTab?: SettingsTab;
}

export function SettingsView({
  currentUser,
  workspace,
  onNavigate,
  onSignOut,
  onUpdateProfile,
  showToast,
  theme,
  onThemeChange,
  initialTab = "account",
}: SettingsViewProps) {
  const state = useSettingsState(currentUser, initialTab, onUpdateProfile, showToast, onNavigate);
  const isGuest = !currentUser;
  const roleLabel =
    currentUser?.role === "creator" ? "Creator Account" :
    currentUser?.role === "affiliate" ? "Affiliate Account" : "Guest Account";
  const backView: ViewMode = workspace === "creator" ? "creator-studio" : "affiliate-dashboard";
  const backLabel = workspace === "creator" ? "Creator Studio" : "Affiliate Dashboard";

  return (
    <div className="min-h-full flex-1 bg-canvas text-text-primary">
      <SettingsHeader currentUser={currentUser} workspace={workspace} onNavigate={onNavigate} onSignOut={onSignOut} backView={backView} backLabel={backLabel} />
      <Container className="px-4 py-6 sm:px-6 sm:py-8">
        {isGuest && (
          <Stack gap="md" className="mb-6 gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <Inline align="start" gap="md" className="gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <DaIcon name="info" size={16} />
              </span>
              <div>
                <DaText variant="bodyStrong" className="text-amber-900">You're browsing as a guest</DaText>
                <DaText variant="bodySmall" className="mt-0.5 text-amber-800">Sign in to save profile details and sync settings across devices.</DaText>
              </div>
            </Inline>
            <DaButton size="sm" onClick={() => onNavigate("login")} className="shrink-0">Sign In</DaButton>
          </Stack>
        )}
        <Grid gap="lg" className="grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
          <SettingsSidebar currentUser={currentUser} roleLabel={roleLabel} activeTab={state.activeTab} onTabChange={state.setActiveTab} />
          <section className="min-w-0 overflow-hidden rounded-3xl border border-border-card bg-surface shadow-xs">
            {state.activeTab === "account" && (
              <AccountSection
                currentUser={currentUser}
                roleLabel={roleLabel}
                isGuest={isGuest}
                fullName={state.fullName}
                email={state.email}
                phone={state.phone}
                onFullNameChange={state.setFullName}
                onEmailChange={state.setEmail}
                onPhoneChange={state.setPhone}
                onReset={state.handleResetProfile}
                onSave={state.handleSaveProfile}
                showToast={showToast}
              />
            )}
            {state.activeTab === "profile-settings" && (
              <ProfileSettingsSection
                currentUser={currentUser} roleLabel={roleLabel} isGuest={isGuest}
                publicName={state.publicName} username={state.username} bio={state.bio}
                location={state.location} website={state.website}
                onPublicNameChange={state.setPublicName} onUsernameChange={state.setUsername}
                onBioChange={state.setBio} onLocationChange={state.setLocation} onWebsiteChange={state.setWebsite}
                onReset={state.handleResetPublicProfile} onSave={state.handleSavePublicProfile} showToast={showToast}
              />
            )}
            {state.activeTab === "preferences" && (
              <PreferencesSection
                theme={theme}
                onThemeChange={onThemeChange}
              />
            )}
          </section>
        </Grid>
      </Container>
    </div>
  );
}

export type { SettingsViewProps };
