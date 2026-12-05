import { useState } from "react";
import {
  DaBadge,
  DaCard,
  DaIcon,
  DaPlanTile,
  DaSidebarItem,
  DaSidebarSection,
  DaText,
} from "../../../components/ui";
import { Cluster, Grid, Stack } from "@/layout";
import { FREE_PLAN_FEATURES, PRO_PLAN_FEATURES } from "../uiDemo.data";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

export function SurfacesShowcase() {
  const [plan, setPlan] = useState<"free" | "pro">("pro");
  const [activeNav, setActiveNav] = useState("overview");

  return (
    <UiDemoSection
      id="surfaces"
      title="Surfaces & navigation"
      description="Cards, membership tiles and sidebar navigation primitives used to compose dashboard screens."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <UiDemoBlock label="Card variants">
          <Stack gap="md">
            <DaCard>
              <DaText variant="cardTitle" tag="h3">
                Surface card
              </DaText>
              <DaText variant="bodyMd" tag="p" className="mt-1">
                The default raised container for page content.
              </DaText>
            </DaCard>
            <DaCard variant="muted">
              <DaText variant="itemTitle" tag="h3">
                Muted card
              </DaText>
              <DaText variant="bodySm" tag="p" className="mt-1">
                Subtle inset surface for secondary information.
              </DaText>
            </DaCard>
            <div className="grid grid-cols-2 gap-3">
              <DaCard variant="inset">
                <DaText variant="caption" tag="span">
                  Inset
                </DaText>
              </DaCard>
              <DaCard variant="qr">
                <DaText variant="caption" tag="span">
                  QR frame
                </DaText>
              </DaCard>
            </div>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Membership tiles">
          <Grid columns={2} gap="sm">
            <DaPlanTile
              plan="free"
              selected={plan === "free"}
              onSelect={() => setPlan("free")}
              label="Free"
              price="₦0"
              features={FREE_PLAN_FEATURES}
            />
            <DaPlanTile
              plan="pro"
              selected={plan === "pro"}
              onSelect={() => setPlan("pro")}
              label="Pro"
              price="₦9,500"
              features={PRO_PLAN_FEATURES}
            />
          </Grid>
        </UiDemoBlock>

        <UiDemoBlock label="Sidebar navigation">
          <div className="rounded-xl border border-border-soft bg-canvas-soft p-3">
            <DaSidebarSection label="Workspace" weight="semibold">
              <Stack gap="xs">
                <DaSidebarItem
                  icon="layout-dashboard"
                  label="Overview"
                  active={activeNav === "overview"}
                  onClick={() => setActiveNav("overview")}
                />
                <DaSidebarItem
                  icon="package"
                  label="Products"
                  active={activeNav === "products"}
                  onClick={() => setActiveNav("products")}
                  trailing={<DaBadge variant="count">4</DaBadge>}
                />
                <DaSidebarItem
                  icon="link"
                  label="Tracking links"
                  active={activeNav === "links"}
                  onClick={() => setActiveNav("links")}
                />
                <DaSidebarItem
                  icon="wallet"
                  label="Payouts"
                  active={activeNav === "payouts"}
                  onClick={() => setActiveNav("payouts")}
                  activeTone="brand"
                />
              </Stack>
            </DaSidebarSection>

            <div className="my-3 border-t border-border-faint" />

            <DaSidebarSection label="Settings" collapsible defaultOpen={false}>
              <DaSidebarItem icon="settings" label="Preferences" size="sm" />
              <DaSidebarItem icon="help-circle" label="Help centre" size="sm" />
            </DaSidebarSection>
          </div>
        </UiDemoBlock>

        <UiDemoBlock label="Metric panel">
          <DaCard variant="muted" className="bg-surface">
            <Cluster gap="sm" justify="between">
              <Cluster gap="sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-muted text-primary">
                  <DaIcon name="trending-up" size={18} />
                </span>
                <div>
                  <DaText variant="caption" tag="p">
                    Total earnings
                  </DaText>
                  <DaText variant="statValue" tag="span">
                    ₦248,500
                  </DaText>
                </div>
              </Cluster>
              <DaBadge>+12.4%</DaBadge>
            </Cluster>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border-faint pt-3">
              {[
                { label: "Sales", value: "184" },
                { label: "Affiliates", value: "32" },
                { label: "Reviews", value: "4.9" },
              ].map((item) => (
                <div key={item.label}>
                  <DaText variant="caption" tag="p">
                    {item.label}
                  </DaText>
                  <DaText variant="value" tag="span">
                    {item.value}
                  </DaText>
                </div>
              ))}
            </div>
          </DaCard>
        </UiDemoBlock>
      </div>
    </UiDemoSection>
  );
}
