import type { AffiliateProfile, Product, ViewMode } from "../../../types";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { StorefrontHero } from "./storefront-detail/StorefrontHero";
import { CuratedProductCard } from "./storefront-detail/CuratedProductCard";

interface StorefrontDetailProps {
  storefront: AffiliateProfile;
  products: Product[];
  savedProductIds: string[];
  onBack: () => void;
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  onApplyToPromote: (product: Product) => void;
  onBuyFromAffiliate: (product: Product) => void;
}

export function StorefrontDetail({
  storefront,
  products,
  savedProductIds,
  onBack,
  onToggleSave,
  onSelectProduct,
  onNavigate,
  onApplyToPromote,
  onBuyFromAffiliate,
}: StorefrontDetailProps) {
  const curatedProducts = products.filter((p) =>
    storefront.curatedProductIds.includes(p.id),
  );

  return (
    <Stack gap="xl" className="animate-in fade-in">
      <DaButton
        variant="ghost"
        size="none"
        prefixIcon="arrow-left"
        onClick={onBack}
        className="text-xs font-semibold text-neutral-600 hover:text-text-primary"
      >
        Back to All Storefronts
      </DaButton>

      <StorefrontHero storefront={storefront} />

      <div>
        <Inline gap="none" justify="between" className="mb-4">
          <div>
            <DaText variant="cardTitle" tag="h2" className="text-lg">
              Curated Products by {storefront.username}
            </DaText>
            <DaText variant="bodyMuted">
              Hand-picked by this affiliate.
            </DaText>
          </div>
          <DaText variant="metaStrong" tag="span" color="tertiary">
            {storefront.curatedProductIds.length} Recommended Products
          </DaText>
        </Inline>

        <Grid gap="lg" className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {curatedProducts.map((product) => {
            return (
              <CuratedProductCard
                key={product.id}
                product={product}
                isSaved={savedProductIds.includes(product.id)}
                storefrontUsername={storefront.username}
                onToggleSave={onToggleSave}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
                onApply={onApplyToPromote}
                onBuy={onBuyFromAffiliate}
              />
            );
          })}
        </Grid>
      </div>
    </Stack>
  );
}
