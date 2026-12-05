import {
  DaAvatar,
  DaBadge,
  DaIcon,
  DaIconTile,
  DaLogo,
  DaPlanBadge,
  DaStatusDot,
  DaStatusPill,
  DaText,
} from "../../../components/ui";
import { Cluster, Grid, Inline, Stack } from "@/layout";
import { DEMO_ICONS } from "../uiDemo.data";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

export function IdentityShowcase() {
  return (
    <UiDemoSection
      id="identity"
      title="Identity & status"
      description="Avatars, badges, live status pills, icon tiles and the shared KOVE icon registry."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <UiDemoBlock label="Avatars">
          <Stack gap="md">
            <Cluster gap="sm" align="end">
              <DaAvatar name="Tayo Adeyemi" size="xs" />
              <DaAvatar name="Chidi Growth" size="sm" />
              <DaAvatar name="Ngozi Okafor" size="md" />
              <DaAvatar name="Kove Studio" size="lg" />
              <DaAvatar name="Ada" size="xl" />
            </Cluster>
            <Cluster gap="sm">
              <DaAvatar name="" size="md" />
              <DaAvatar name="Guest" size="md" ring={false} />
              <DaAvatar name="Verified Store" size="md" />
            </Cluster>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Badges & plans">
          <Stack gap="md">
            <Cluster gap="sm">
              <DaBadge>Brand badge</DaBadge>
              <DaBadge variant="neutral">Neutral</DaBadge>
              <DaBadge variant="count">12</DaBadge>
            </Cluster>
            <Cluster gap="sm" align="center">
              <DaPlanBadge plan="free" size="xs" />
              <DaPlanBadge plan="pro" size="sm" />
              <DaPlanBadge plan="pro" size="md" />
            </Cluster>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Live status">
          <Stack gap="md">
            <Cluster gap="lg">
              <DaStatusPill tone="emerald">Live</DaStatusPill>
              <DaStatusPill tone="amber">In review</DaStatusPill>
              <DaStatusPill tone="rose">Failed</DaStatusPill>
              <DaStatusPill tone="neutral" pulse={false}>
                Draft
              </DaStatusPill>
              <DaStatusPill tone="brand">Syncing</DaStatusPill>
            </Cluster>
            <Inline gap="lg">
              <Inline gap="sm">
                <DaStatusDot />
                <DaText variant="caption" tag="span">Pulse dot</DaText>
              </Inline>
              <Inline gap="sm">
                <DaStatusDot className="bg-amber-500" />
                <DaText variant="caption" tag="span">Amber dot</DaText>
              </Inline>
            </Inline>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Icon tiles">
          <Cluster gap="md">
            <DaIconTile size="sm" tone="brand">
              <DaIcon name="sparkles" size={16} />
            </DaIconTile>
            <DaIconTile size="md" tone="brand">
              <DaIcon name="shopping-bag" size={24} />
            </DaIconTile>
            <DaIconTile size="md" tone="emerald">
              <DaIcon name="wallet" size={24} />
            </DaIconTile>
            <DaIconTile size="md" tone="neutral">
              <DaIcon name="settings" size={24} />
            </DaIconTile>
          </Cluster>
        </UiDemoBlock>

        <UiDemoBlock label="Icons">
          <Grid columns="auto-fill" minChildWidth="4.5rem" gap="sm">
            {DEMO_ICONS.map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-2 rounded-xl border border-border-faint bg-canvas-soft px-2 py-3"
              >
                <DaIcon name={name} size="lg" className="text-primary" />
                <DaText variant="captionMono" tag="span" className="text-center">
                  {name}
                </DaText>
              </div>
            ))}
          </Grid>
        </UiDemoBlock>

        <UiDemoBlock label="Logo">
          <Stack gap="md">
            <DaLogo />
            <DaText variant="caption" tag="p">
              The shared KOVE wordmark used in navigation surfaces.
            </DaText>
          </Stack>
        </UiDemoBlock>
      </div>
    </UiDemoSection>
  );
}
