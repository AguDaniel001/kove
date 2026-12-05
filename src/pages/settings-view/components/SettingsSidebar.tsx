import type { AuthUser } from "../../../types";
import { DaAvatar, DaBadge, DaButton, DaIcon, DaText } from "../../../components/ui";
import { Inline } from "@/layout";
import { settingsTabs, type SettingsTab } from "../settings.data";

interface SettingsSidebarProps {
  currentUser: AuthUser | null;
  roleLabel: string;
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

export function SettingsSidebar({
  currentUser,
  roleLabel,
  activeTab,
  onTabChange,
}: SettingsSidebarProps) {
  return (
    <aside className="min-w-0">
      <Inline
        as="nav"
        align="stretch"
        gap="sm"
        className="gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {settingsTabs.map((tab) => (
          <DaButton
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            variant={activeTab === tab.value ? "brand" : "secondary"}
            size="sm"
            prefixIcon={tab.icon}
            className="shrink-0 justify-start rounded-xl lg:w-full"
          >
            {tab.label}
          </DaButton>
        ))}
      </Inline>

      <div className="mt-4 hidden rounded-2xl border border-border-card bg-surface p-4 lg:block">
        <Inline gap="md" className="gap-3">
          <DaAvatar
            src={currentUser?.avatar}
            name={currentUser?.name ?? "Guest"}
            size="md"
          />
          <div className="min-w-0">
            <DaText variant="bodyStrong" className="truncate text-text-primary">
              {currentUser?.name ?? "Guest User"}
            </DaText>
            <DaText variant="metaSm" className="truncate text-text-tertiary">
              {currentUser?.phone ?? "Not signed in"}
            </DaText>
          </div>
        </Inline>

        <Inline
          gap="sm"
          className="mt-3 gap-1.5 border-t border-border-soft pt-3"
        >
          <DaBadge>{roleLabel}</DaBadge>
          {currentUser?.isVerified && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
              <DaIcon name="shield-check" size={11} />
              Verified
            </span>
          )}
        </Inline>
      </div>
    </aside>
  );
}
