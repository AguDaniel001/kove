import React, { useMemo, useState } from "react";
import type {
  AffiliateProfile,
  AuthUser,
  Product,
  ViewMode,
} from "../../types";
import { Container, Grid, Stack } from "@/layout";
import { ProductTopBar } from "./components/ProductTopBar";
import { ProductGallery } from "./components/ProductGallery";
import { ProductPurchasePanel } from "./components/ProductPurchasePanel";
import { ProductTabs } from "./components/ProductTabs";
import { AffiliateStoresModal } from "./components/AffiliateStoresModal";

interface ProductDetailProps {
  product: Product;
  onNavigate: (view: ViewMode) => void;
  onApplyToPromote: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  onBuyFromAffiliate?: (product: Product, affiliateHandle: string) => void;
  affiliates?: AffiliateProfile[];
  isSaved: boolean;
  onToggleSave: () => void;
  currentUser: AuthUser | null;
  onSignOut: () => void;
  workspace?: "creator" | "affiliate";
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  onNavigate,
  onApplyToPromote,
  onBuyFromAffiliate,
  affiliates = [],
  isSaved,
  onToggleSave,
  currentUser,
  onSignOut,
  workspace = "creator",
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showAffiliateStoresModal, setShowAffiliateStoresModal] =
    useState(false);

  const affiliateEarningsPerSale = Math.round(
    (product.price * product.commissionRate) / 100,
  );

  const availableStores = useMemo(() => {
    const direct = affiliates.filter((a) =>
      a.curatedProductIds.includes(product.id),
    );
    if (direct.length > 0) return direct;
    return affiliates.slice(0, 2);
  }, [affiliates, product.id]);

  const handleSelectAffiliateToBuy = (affiliateHandle: string) => {
    setShowAffiliateStoresModal(false);
    if (onBuyFromAffiliate) {
      onBuyFromAffiliate(product, affiliateHandle);
    } else {
      onNavigate("checkout");
    }
  };

  return (
    <div className="flex-1 bg-canvas min-h-full text-text-primary">
      <ProductTopBar
        product={product}
        currentUser={currentUser}
        workspace={workspace}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />

      <Container size="default" className="px-4 sm:px-6 py-10">
        <Stack gap="xl" className="gap-10">
          <Grid
            gap="2xl"
            className="grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <ProductGallery
              product={product}
              activeImageIndex={activeImageIndex}
              onSelectImage={setActiveImageIndex}
            />

            <ProductPurchasePanel
              product={product}
              isSaved={isSaved}
              onToggleSave={onToggleSave}
              onApplyToPromote={onApplyToPromote}
              onOpenStores={() => setShowAffiliateStoresModal(true)}
            />
          </Grid>

          <ProductTabs
            product={product}
            affiliateEarningsPerSale={affiliateEarningsPerSale}
          />
        </Stack>
      </Container>

      {showAffiliateStoresModal && (
        <AffiliateStoresModal
          product={product}
          stores={availableStores}
          onClose={() => setShowAffiliateStoresModal(false)}
          onSelectAffiliate={handleSelectAffiliateToBuy}
        />
      )}
    </div>
  );
};
