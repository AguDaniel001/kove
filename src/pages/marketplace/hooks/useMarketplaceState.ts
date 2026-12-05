import React, { useMemo, useState } from "react";
import type { AffiliateProfile, Product, ProductCategory, ViewMode } from "../../../types";
import { filterAffiliates, filterProducts, type MarketplaceTab, type SortBy } from "../marketplace.utils";

export function useMarketplaceState(
  products: Product[],
  affiliates: AffiliateProfile[],
  onSelectProduct: (product: Product) => void,
  onNavigate: (view: ViewMode) => void,
  onBuyFromAffiliate?: (product: Product, affiliateHandle: string) => void,
  onApplyToPromote?: (product: Product) => void,
) {
  const [marketplaceTab, setMarketplaceTab] = useState<MarketplaceTab>("products");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("All");
  const [sortBy, setSortBy] = useState<SortBy>("popular");
  const [affiliateSearch, setAffiliateSearch] = useState("");
  const [selectedStorefront, setSelectedStorefront] = useState<AffiliateProfile | null>(null);
  const [applyProductModal, setApplyProductModal] = useState<Product | null>(null);
  const [applicantNote, setApplicantNote] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [availableAffiliatesModalProduct, setAvailableAffiliatesModalProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredProducts = useMemo(
    () => filterProducts(products, selectedCategory, searchQuery, sortBy),
    [products, selectedCategory, searchQuery, sortBy],
  );
  const filteredAffiliates = useMemo(
    () => filterAffiliates(affiliates, affiliateSearch),
    [affiliates, affiliateSearch],
  );

  const handleBuyFromAffiliateClick = (product: Product, affiliateHandle: string) => {
    if (onBuyFromAffiliate) onBuyFromAffiliate(product, affiliateHandle);
    else {
      onSelectProduct(product);
      onNavigate("checkout");
    }
  };

  const handleCopyTrackingLink = (product: Product) => {
    const trackingLink = `https://kove.network/p/${product.id}?ref=aff_${Date.now().toString(36)}`;
    navigator.clipboard?.writeText(trackingLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleApplySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!applyProductModal) return;
    onApplyToPromote?.(applyProductModal);
    const title = applyProductModal.title;
    setApplyProductModal(null);
    setApplicantNote("");
    showToast(`Promotion application submitted for "${title}". Referral link ready!`);
  };

  return {
    marketplaceTab, setMarketplaceTab, searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory, sortBy, setSortBy,
    affiliateSearch, setAffiliateSearch, selectedStorefront, setSelectedStorefront,
    applyProductModal, setApplyProductModal, applicantNote, setApplicantNote,
    copiedLink, setCopiedLink, availableAffiliatesModalProduct,
    setAvailableAffiliatesModalProduct, toastMessage, showToast,
    filteredProducts, filteredAffiliates,
    handleBuyFromAffiliateClick, handleCopyTrackingLink, handleApplySubmit,
  };
}
