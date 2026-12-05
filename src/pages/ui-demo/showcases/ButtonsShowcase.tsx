import {
  DaButton,
  DaText,
  type ButtonSize,
  type ButtonVariant,
} from "../../../components/ui";
import { Cluster, Inline, Stack } from "@/layout";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

const BUTTON_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "brand",
  "brandSoft",
  "muted",
  "soft",
  "chip",
  "chipActive",
  "danger",
  "ghost",
  "link",
  "micro",
  "channel",
  "channelNeutral",
  "tab",
  "tabActive",
];

const BUTTON_SIZES: ButtonSize[] = ["2xs", "xs", "sm", "md", "lg"];

export function ButtonsShowcase() {
  return (
    <UiDemoSection
      id="buttons"
      title="Buttons"
      description="One DaButton covers every action style in the product, including link, tab, chip and payment-channel variants."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <UiDemoBlock label="Variants">
          <Cluster gap="sm">
            {BUTTON_VARIANTS.map((variant) => (
              <DaButton
                key={variant}
                variant={variant}
                size="sm"
                onClick={() => undefined}
              >
                {variant}
              </DaButton>
            ))}
          </Cluster>
        </UiDemoBlock>

        <UiDemoBlock label="Sizes">
          <Cluster gap="sm" align="end">
            {BUTTON_SIZES.map((size) => (
              <DaButton
                key={size}
                size={size}
                onClick={() => undefined}
              >
                {size}
              </DaButton>
            ))}
          </Cluster>
        </UiDemoBlock>

        <UiDemoBlock label="Icons, states & links">
          <Stack gap="md">
            <Cluster gap="sm">
              <DaButton prefixIcon="plus" onClick={() => undefined}>
                With prefix
              </DaButton>
              <DaButton
                variant="secondary"
                suffixIcon="arrow-right"
                onClick={() => undefined}
              >
                With suffix
              </DaButton>
              <DaButton
                iconOnly
                icon="sparkles"
                label="Sparkle"
                onClick={() => undefined}
              />
              <DaButton
                iconOnly
                icon="bell"
                label="Notifications"
                variant="secondary"
                onClick={() => undefined}
              />
            </Cluster>

            <Cluster gap="sm">
              <DaButton loading onClick={() => undefined}>
                Saving
              </DaButton>
              <DaButton disabled onClick={() => undefined}>
                Disabled
              </DaButton>
              <DaButton
                variant="danger"
                prefixIcon="log-out"
                onClick={() => undefined}
              >
                Sign out
              </DaButton>
            </Cluster>

            <Cluster gap="sm">
              <DaButton
                href="#buttons"
                variant="link"
                suffixIcon="arrow-up-right"
              >
                Anchor link
              </DaButton>
              <DaButton
                href="#buttons"
                variant="channel"
                prefixIcon="message-square"
              >
                WhatsApp
              </DaButton>
              <DaButton
                href="#buttons"
                variant="channelNeutral"
                prefixIcon="mail"
              >
                Email
              </DaButton>
            </Cluster>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Full width">
          <Stack gap="sm">
            <DaButton fullWidth size="lg" suffixIcon="arrow-right">
              Continue to checkout
            </DaButton>
            <DaButton fullWidth variant="secondary" size="lg">
              Save as draft
            </DaButton>
            <Inline gap="sm" justify="between">
              <DaText variant="caption" tag="span">
                Buttons preserve loading, disabled and icon behaviour.
              </DaText>
              <DaText variant="captionMono" tag="span">
                DaButton
              </DaText>
            </Inline>
          </Stack>
        </UiDemoBlock>
      </div>
    </UiDemoSection>
  );
}
