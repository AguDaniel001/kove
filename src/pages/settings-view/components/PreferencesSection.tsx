import { DaSelect, DaText } from "../../../components/ui";
import { Grid } from "@/layout";
import { themeOptions } from "../settings.data";
import type { ThemeMode } from "../../../types";

interface PreferencesSectionProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export function PreferencesSection({
  theme,
  onThemeChange,
}: PreferencesSectionProps) {
  return (
    <>
      <div className="border-b border-border-soft p-5 sm:p-6">
        <DaText variant="sectionTitle" tag="h2" className="text-text-primary">Appearance</DaText>
        <DaText variant="bodySmall" className="mt-1 text-text-tertiary">
          Choose how KOVE looks for you.
        </DaText>
      </div>

      <Grid
        gap="md"
        className="grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6"
      >
        <DaSelect
          label="Theme"
          prefixIcon="settings"
          options={themeOptions}
          value={theme}
          helperText="Choose light, dark, or follow your device setting."
          onChange={(event) => {
            const value = event.target.value;
            if (value === "light" || value === "dark" || value === "system") {
              onThemeChange(value);
            }
          }}
        />
      </Grid>

    </>
  );
}
