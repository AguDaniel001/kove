import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { AffiliateProfile, AuthUser, Product, ViewMode } from "../../types";
import { Container, Inline } from "@/layout";
import { categories, getAffiliatesForProduct } from "./marketplace.utils";
import { MarketplaceHeader } from "./components/MarketplaceHeader";
import { MarketplaceToolbar } from "./components/MarketplaceToolbar";
import { ProductCatalog } from "./components/ProductCatalog";
import { StorefrontDirectory } from "./components/StorefrontDirectory";
import { StorefrontDetail } from "./components/StorefrontDetail";
import { AvailableStoresModal } from "./components/AvailableStoresModal";
import { ApplyToPromoteModal } from "./components/ApplyToPromoteModal";
import { useMarketplaceState } from "./hooks/useMarketplaceState";

interface MarketplaceProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  savedProductIds: string[];
  onToggleSave: (productId: string) => void;
  affiliates?: AffiliateProfile[];
  onBuyFromAffiliate?: (product: Product, affiliateHandle: string) => void;
  onApplyToPromote?: (product: Product) => void;
  currentUser: AuthUser | null;
  onSignOut: () => void;
  workspace?: "creator" | "affiliate";
}

export const Marketplace: React.FC<MarketplaceProps> = ({
  products,
  onSelectProduct,
  onNavigate,
  savedProductIds,
  onToggleSave,
  affiliates = [],
  onBuyFromAffiliate,
  onApplyToPromote,
  currentUser,
  onSignOut,
  workspace = "creator",
}) => {
  const state = useMarketplaceState(products, affiliates, onSelectProduct, onNavigate, onBuyFromAffiliate, onApplyToPromote);
  const isAffiliateAccount = currentUser?.role === "affiliate" || (!currentUser && workspace === "affiliate");
  const storefrontTabLabel = isAffiliateAccount ? "Creators" : "Affiliates & Creators";
  const storefrontPageTitle = isAffiliateAccount ? "Verified Creator Storefronts" : "Verified Affiliate & Creator Storefronts";
  const storefrontSearchPlaceholder = isAffiliateAccount ? "Search creators..." : "Search affiliates or creators...";

  const handleVisitStorefront = (affiliate: AffiliateProfile) => {
    state.setAvailableAffiliatesModalProduct(null);
    state.setSelectedStorefront(affiliate);
    state.setMarketplaceTab("storefronts");
    state.showToast(`Entered ${affiliate.username}'s Storefront`);
  };

  return (
    <div className="min-h-full flex-1 bg-canvas text-text-primary">
      <MarketplaceHeader
        title={state.marketplaceTab === "storefronts" ? storefrontPageTitle : "Marketplace Products"}
        workspace={workspace}
        currentUser={currentUser}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />
      <Container className="px-4 py-8 sm:px-6">
        <MarketplaceToolbar
          marketplaceTab={state.marketplaceTab}
          storefrontTabLabel={storefrontTabLabel}
          storefrontSearchPlaceholder={storefrontSearchPlaceholder}
          productCount={state.filteredProducts.length}
          affiliateCount={affiliates.length}
          searchQuery={state.searchQuery}
          affiliateSearch={state.affiliateSearch}
          onSearchChange={state.setSearchQuery}
          onAffiliateSearchChange={state.setAffiliateSearch}
          onClearSearch={() => { state.setSearchQuery(""); state.setAffiliateSearch(""); }}
          onShowProducts={() => { state.setMarketplaceTab("products"); state.setSelectedStorefront(null); }}
          onShowStorefronts={() => state.setMarketplaceTab("storefronts")}
        />
        {state.marketplaceTab === "storefronts" && state.selectedStorefront ? (
          <StorefrontDetail
            storefront={state.selectedStorefront}
            products={products}
            savedProductIds={savedProductIds}
            onBack={() => state.setSelectedStorefront(null)}
            onToggleSave={onToggleSave}
            onSelectProduct={onSelectProduct}
            onNavigate={onNavigate}
            onApplyToPromote={state.setApplyProductModal}
            onBuyFromAffiliate={(product) => state.handleBuyFromAffiliateClick(product, state.selectedStorefront!.username)}
          />
        ) : state.marketplaceTab === "storefronts" ? (
          <StorefrontDirectory
            affiliates={state.filteredAffiliates}
            products={products}
            affiliateSearch={state.affiliateSearch}
            isAffiliateAccount={isAffiliateAccount}
            onOpenStorefront={state.setSelectedStorefront}
            onClearSearch={() => state.setAffiliateSearch("")}
          />
        ) : (
          <ProductCatalog
            products={state.filteredProducts}
            categories={categories}
            selectedCategory={state.selectedCategory}
            sortBy={state.sortBy}
            searchQuery={state.searchQuery}
            savedProductIds={savedProductIds}
            onSelectCategory={state.setSelectedCategory}
            onSortChange={state.setSortBy}
            onResetFilters={() => { state.setSelectedCategory("All"); state.setSearchQuery(""); }}
            onSelectProduct={onSelectProduct}
            onNavigate={onNavigate}
            onToggleSave={onToggleSave}
            onApplyToPromote={state.setApplyProductModal}
            onBuyFromAffiliate={state.setAvailableAffiliatesModalProduct}
          />
        )}
      </Container>
      {state.availableAffiliatesModalProduct && (
        <AvailableStoresModal
          product={state.availableAffiliatesModalProduct}
          affiliates={getAffiliatesForProduct(affiliates, state.availableAffiliatesModalProduct)}
          onClose={() => state.setAvailableAffiliatesModalProduct(null)}
          onVisitStorefront={handleVisitStorefront}
          onBuy={(product, username) => {
            state.setAvailableAffiliatesModalProduct(null);
            state.handleBuyFromAffiliateClick(product, username);
          }}
        />
      )}
      {state.applyProductModal && (
        <ApplyToPromoteModal
          product={state.applyProductModal}
          copiedLink={state.copiedLink}
          applicantNote={state.applicantNote}
          onNoteChange={state.setApplicantNote}
          onCopyLink={state.handleCopyTrackingLink}
          onClose={() => state.setApplyProductModal(null)}
          onSubmit={state.handleApplySubmit}
        />
      )}
      {state.toastMessage && (
        <Inline gap="md" className="fixed bottom-6 right-6 z-50 gap-2.5 rounded-xl border border-neutral-700 bg-cta px-4 py-3 text-xs text-white shadow-2xl animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{state.toastMessage}</span>
        </Inline>
      )}
    </div>
  );
};
