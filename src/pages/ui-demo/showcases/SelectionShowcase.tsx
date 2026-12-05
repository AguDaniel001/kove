import { useState } from "react";
import {
  DaCheckbox,
  DaRadioCard,
  DaSegmentedControl,
  DaSelectableCard,
  DaText,
} from "../../../components/ui";
import { Cluster, Grid, Stack } from "@/layout";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

export function SelectionShowcase() {
  const [agree, setAgree] = useState(true);
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [role, setRole] = useState<"creator" | "affiliate">("creator");
  const [workspace, setWorkspace] = useState<"creator" | "affiliate">(
    "creator",
  );
  const [density, setDensity] = useState<"compact" | "cozy">("cozy");

  return (
    <UiDemoSection
      id="selection"
      title="Selection"
      description="Mutually exclusive and multi-select controls: segmented switches, checkboxes, compact radio cards and rich selectable cards."
    >
      <Grid columns="auto-fit" minChildWidth="18rem" gap="md">
        <UiDemoBlock label="Segmented control">
          <Stack gap="md">
            <DaSegmentedControl
              ariaLabel="Sign-in method"
              value={method}
              onChange={setMethod}
              options={[
                { value: "phone", label: "Phone & SMS OTP" },
                { value: "email", label: "Email & Password" },
              ]}
            />
            <DaText variant="caption" tag="p">
              Selected: {method === "phone" ? "Phone & SMS OTP" : "Email & Password"}
            </DaText>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Checkbox">
          <Stack gap="md">
            <DaCheckbox
              checked={agree}
              onChange={setAgree}
              label="I agree to the KOVE Terms of Service and Privacy Policy."
            />
            <DaCheckbox
              checked={false}
              onChange={() => undefined}
              label="Send me product updates (soft tone)"
            />
            <DaCheckbox
              checked
              onChange={() => undefined}
              label="Strong tone label"
              tone="strong"
            />
            <DaCheckbox
              checked={false}
              onChange={() => undefined}
              label="Disabled option"
              disabled
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Radio cards">
          <Stack gap="md">
            <Grid columns={2} gap="sm">
              <DaRadioCard
                selected={role === "creator"}
                onSelect={() => setRole("creator")}
                icon="layers"
                title="Creator"
                subtitle="Sell & manage products"
              />
              <DaRadioCard
                selected={role === "affiliate"}
                onSelect={() => setRole("affiliate")}
                icon="trending-up"
                title="Affiliate"
                subtitle="Promote & earn"
              />
            </Grid>
            <DaText variant="caption" tag="p">
              Signed in as {role}
            </DaText>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Selectable cards">
          <Stack gap="sm">
            <DaSelectableCard
              selected={workspace === "creator"}
              onSelect={() => setWorkspace("creator")}
              icon="shopping-bag"
              title="Creator workspace"
              subtitle="Publish and price products"
              description="Track sales, approve affiliates and request payouts."
            />
            <DaSelectableCard
              selected={workspace === "affiliate"}
              onSelect={() => setWorkspace("affiliate")}
              icon="share"
              title="Affiliate workspace"
              subtitle="Promote products for commission"
              description="Browse the marketplace, apply to promote and earn."
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Mixed cluster">
          <Cluster gap="sm">
            <DaCheckbox
              checked={agree}
              onChange={setAgree}
              label="Email me"
            />
            <DaSegmentedControl
              ariaLabel="Density"
              value={density}
              onChange={setDensity}
              options={[
                { value: "compact", label: "Compact" },
                { value: "cozy", label: "Cozy" },
              ]}
            />
          </Cluster>
        </UiDemoBlock>
      </Grid>
    </UiDemoSection>
  );
}
