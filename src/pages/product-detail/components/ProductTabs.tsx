import { useState } from "react";
import type { Product } from "../../../types";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

type DetailTab = "overview" | "commission" | "requirements" | "marketing";

const tabs: { id: DetailTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "commission", label: "Commission Terms" },
  { id: "requirements", label: "Promotional Guidelines" },
  { id: "marketing", label: "Marketing Materials" },
];

interface ProductTabsProps {
  product: Product;
  affiliateEarningsPerSale: number;
}

export function ProductTabs({
  product,
  affiliateEarningsPerSale,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [copiedAsset, setCopiedAsset] = useState<string | null>(null);

  const handleCopyAsset = (title: string) => {
    setCopiedAsset(title);
    setTimeout(() => setCopiedAsset(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-border-card p-6 shadow-xs">
      <Inline
        gap="xl"
        className="border-b border-border-soft pb-3 text-xs font-semibold"
      >
        {tabs.map((tab) => (
          <DaButton
            key={tab.id}
            variant="ghost"
            size="none"
            onClick={() => setActiveTab(tab.id)}
            className={`-mb-3 border-b-2 pb-3 hover:bg-transparent ${
              activeTab === tab.id
                ? "border-primary text-text-primary"
                : "border-transparent text-neutral-400 hover:text-neutral-700"
            }`}
          >
            {tab.label}
          </DaButton>
        ))}
      </Inline>

      <div className="pt-6 text-xs text-neutral-700 leading-relaxed">
        {activeTab === "overview" && (
          <Stack gap="md" className="max-w-3xl">
            <DaText variant="itemTitle" tag="h4" className="text-sm text-neutral-900">
              What's inside:
            </DaText>
            <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
              {product.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </Stack>
        )}

        {activeTab === "commission" && (
          <Stack gap="md" className="max-w-3xl">
            <Grid gap="md" className="grid-cols-1 sm:grid-cols-3 mb-4">
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <DaText variant="metaSm" tag="span" className="block">
                  Direct Commission
                </DaText>
                <DaText variant="value" tag="span" color="brand" className="text-base">
                  {product.commissionRate}%
                </DaText>
              </div>
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <DaText variant="metaSm" tag="span" className="block">
                  Net per Sale
                </DaText>
                <DaText variant="value" tag="span" className="text-base text-neutral-900">
                  ₦{affiliateEarningsPerSale.toLocaleString()}
                </DaText>
              </div>
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <DaText variant="metaSm" tag="span" className="block">
                  Cookie Duration
                </DaText>
                <DaText variant="value" tag="span" className="text-base text-neutral-900">
                  30 Days
                </DaText>
              </div>
            </Grid>
          </Stack>
        )}

        {activeTab === "requirements" && (
          <Stack gap="md" className="gap-3 max-w-3xl">
            <DaText variant="itemTitle" tag="h4" className="text-sm text-neutral-900">
              Creator Guidelines for Promotion:
            </DaText>
            <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
              {product.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </Stack>
        )}

        {activeTab === "marketing" && (
          <Stack gap="md" className="max-w-3xl">
            <DaText variant="itemTitle" tag="h4" className="text-sm text-neutral-900">
              Downloadable Promotional Assets:
            </DaText>
            <Grid gap="md" className="gap-3 grid-cols-1 sm:grid-cols-2">
              {product.marketingAssets.map((asset, i) => (
                <Inline
                  key={i}
                  justify="between"
                  className="p-3 rounded-xl border border-border bg-neutral-50"
                >
                  <div>
                    <DaText variant="itemTitle" tag="div" className="text-neutral-800">
                      {asset.title}
                    </DaText>
                    <DaText variant="bodySmallMuted" tag="div">
                      {asset.type} · {asset.size}
                    </DaText>
                  </div>
                  <DaButton
                    variant="secondary"
                    size="xs"
                    prefixIcon={copiedAsset === asset.title ? "check" : "copy"}
                    onClick={() => handleCopyAsset(asset.title)}
                    className="px-2.5 py-1 text-[11px] font-medium text-neutral-700"
                  >
                    {copiedAsset === asset.title ? "Copied" : "Copy"}
                  </DaButton>
                </Inline>
              ))}
            </Grid>
          </Stack>
        )}
      </div>
    </div>
  );
}
