import {
  DaText,
  type TextColor,
  type TextWeight,
  type TypoVariant,
} from "../../../components/ui";
import { Cluster, Grid, Stack } from "@/layout";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

const TYPO_VARIANTS: { name: TypoVariant; sample: string }[] = [
  { name: "heroTitle", sample: "Sell what you know" },
  { name: "heroSubtitle", sample: "The creator economy, built for Africa." },
  { name: "headlineLg", sample: "Headline large" },
  { name: "headlineMd", sample: "Headline medium" },
  { name: "titleLg", sample: "Title large" },
  { name: "titleMd", sample: "Title medium" },
  { name: "pageTitle", sample: "Page title" },
  { name: "pageDescription", sample: "A short supporting description." },
  { name: "sectionTitle", sample: "Section title" },
  { name: "sectionTitleSm", sample: "Section title small" },
  { name: "cardTitle", sample: "Card title" },
  { name: "cardTitleSm", sample: "Card title small" },
  { name: "itemTitle", sample: "Item title" },
  { name: "bodyMd", sample: "Body copy used across product surfaces." },
  { name: "bodySm", sample: "Smaller supporting body copy." },
  { name: "bodyStrong", sample: "Emphasised body copy." },
  { name: "bodyRelaxed", sample: "Relaxed body copy for long passages." },
  { name: "bodySmall", sample: "Smallest relaxed body copy." },
  { name: "label", sample: "Field label" },
  { name: "caption", sample: "Caption text" },
  { name: "captionMono", sample: "mono_caption_01" },
  { name: "code", sample: "const price = 4200;" },
  { name: "overline", sample: "Overline" },
  { name: "meta", sample: "Meta information" },
  { name: "metaMono", sample: "@chidi_growth" },
  { name: "quote", sample: "“Design is how it works.”" },
  { name: "value", sample: "₦248,500" },
  { name: "priceLg", sample: "₦12,000" },
  { name: "statValue", sample: "18,402" },
];

const TEXT_COLORS: { color: TextColor; label: string }[] = [
  { color: "primary", label: "primary" },
  { color: "secondary", label: "secondary" },
  { color: "tertiary", label: "tertiary" },
  { color: "muted", label: "muted" },
  { color: "soft", label: "soft" },
  { color: "strong", label: "strong" },
  { color: "brand", label: "brand" },
  { color: "danger", label: "danger" },
  { color: "success", label: "success" },
  { color: "warning", label: "warning" },
];

const TEXT_WEIGHTS: TextWeight[] = [
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
];

export function TypographyShowcase() {
  return (
    <UiDemoSection
      id="typography"
      title="Typography"
      description="Named DaText variants keep headings, body copy, metrics and captions consistent across every surface."
    >
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <UiDemoBlock label="Named variants">
          <Stack gap="sm">
            {TYPO_VARIANTS.map(({ name, sample }) => (
              <div
                key={name}
                className="flex flex-col gap-1 border-b border-border-faint pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <DaText
                  variant="captionMono"
                  tag="span"
                  className="shrink-0 text-text-muted"
                >
                  {name}
                </DaText>
                <div className="min-w-0">
                  <DaText variant={name}>{sample}</DaText>
                </div>
              </div>
            ))}
          </Stack>
        </UiDemoBlock>

        <Stack gap="md">
          <UiDemoBlock label="Text colors">
            <Grid columns={1} gap="sm">
              {TEXT_COLORS.map(({ color, label }) => (
                <Cluster key={color} gap="sm" justify="between">
                  <DaText
                    variant="captionMono"
                    tag="span"
                    color="muted"
                  >
                    {label}
                  </DaText>
                  <DaText tag="span" color={color} weight="semibold">
                    The quick brown fox
                  </DaText>
                </Cluster>
              ))}
            </Grid>
          </UiDemoBlock>

          <UiDemoBlock label="Weights">
            <Stack gap="sm">
              {TEXT_WEIGHTS.map((weight) => (
                <Cluster key={weight} gap="sm" justify="between">
                  <DaText variant="captionMono" tag="span" color="muted">
                    {weight}
                  </DaText>
                  <DaText tag="span" size="base" weight={weight}>
                    KOVE
                  </DaText>
                </Cluster>
              ))}
            </Stack>
          </UiDemoBlock>
        </Stack>
      </div>
    </UiDemoSection>
  );
}
