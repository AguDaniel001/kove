import type { AffiliateProfile, Product } from "../../../types";
import { Grid, Stack } from "@/layout";
import { DaEmptyState } from "../../../components/composite";
import { DaText } from "../../../components/ui";
import { StorefrontCard } from "./StorefrontCard";

interface StorefrontDirectoryProps {
  affiliates: AffiliateProfile[];
  products: Product[];
  affiliateSearch: string;
  isAffiliateAccount: boolean;
  onOpenStorefront: (affiliate: AffiliateProfile) => void;
  onClearSearch: () => void;
}

export function StorefrontDirectory({
  affiliates,
  products,
  affiliateSearch,
  isAffiliateAccount,
  onOpenStorefront,
  onClearSearch,
}: StorefrontDirectoryProps) {
  return (
    <Stack gap="lg">
      <Stack
        gap="md"
        justify="between"
        className="gap-3 sm:flex-row sm:items-center"
      >
        <DaText
          variant="bodyMuted"
          className="min-w-0 text-xs sm:text-sm"
        >
          {isAffiliateAccount
            ? "Curated products from verified creators."
            : "Curated products from verified affiliates and creators."}
        </DaText>
        <DaText
          variant="metaStrong"
          tag="div"
          color="tertiary"
          className="shrink-0 self-start rounded-xl border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold shadow-2xs sm:self-auto"
        >
          {affiliates.length} Active{" "}
          {isAffiliateAccount ? "Creator" : "Affiliate & Creator"} Stores
        </DaText>
      </Stack>

      {affiliates.length === 0 ? (
        <DaEmptyState
          icon="store"
          title={
            `No ${isAffiliateAccount ? "creator" : "affiliate or creator"} storefronts match "${affiliateSearch}"`
          }
          description="Try a different name or clear the search."
          actionLabel="Clear Search"
          onAction={onClearSearch}
          className="py-16"
        />
      ) : (
        <Grid gap="lg" className="grid-cols-1 md:grid-cols-2">
          {affiliates.map((affiliate) => (
            <StorefrontCard
              key={affiliate.id}
              affiliate={affiliate}
              products={products}
              onOpen={onOpenStorefront}
            />
          ))}
        </Grid>
      )}
    </Stack>
  );
}
