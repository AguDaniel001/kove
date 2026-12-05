import type { DaIconName } from "../../components/ui";

export type SettingsTab = "account" | "profile-settings" | "preferences";

export const settingsTabs: {
  value: SettingsTab;
  label: string;
  icon: DaIconName;
}[] = [
  { value: "profile-settings", label: "Profile Settings", icon: "user" },
  { value: "account", label: "Account", icon: "user-cog" },
  { value: "preferences", label: "Preferences", icon: "settings" },
];

export const themeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export const deriveUsername = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
