import { Search } from "lucide-react";
import { Inline, Stack } from "@/layout";
import { DaButton } from "../../../components/ui";

type MarketplaceTab = "products" | "storefronts";

interface MarketplaceToolbarProps {
  marketplaceTab: MarketplaceTab;
  storefrontTabLabel: string;
  storefrontSearchPlaceholder: string;
  productCount: number;
  affiliateCount: number;
  searchQuery: string;
  affiliateSearch: string;
  onSearchChange: (value: string) => void;
  onAffiliateSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onShowProducts: () => void;
  onShowStorefronts: () => void;
}

export function MarketplaceToolbar({
  marketplaceTab,
  storefrontTabLabel,
  storefrontSearchPlaceholder,
  productCount,
  affiliateCount,
  searchQuery,
  affiliateSearch,
  onSearchChange,
  onAffiliateSearchChange,
  onClearSearch,
  onShowProducts,
  onShowStorefronts,
}: MarketplaceToolbarProps) {
  return (
    <Stack gap="md" className="mb-6 gap-3 md:flex-row md:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
        {marketplaceTab === "products" ? (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-12 pr-12 py-3 bg-white hover:bg-field-hover focus:bg-white text-sm sm:text-base text-text-primary placeholder:text-neutral-400 rounded-2xl border-2 border-border focus:border-primary focus:ring-3 focus:ring-primary/10 focus:outline-none transition-all shadow-xs"
          />
        ) : (
          <input
            type="text"
            value={affiliateSearch}
            onChange={(e) => onAffiliateSearchChange(e.target.value)}
            placeholder={storefrontSearchPlaceholder}
            className="w-full pl-12 pr-12 py-3 bg-white hover:bg-field-hover focus:bg-white text-sm sm:text-base text-text-primary placeholder:text-neutral-400 rounded-2xl border-2 border-border focus:border-primary focus:ring-3 focus:ring-primary/10 focus:outline-none transition-all shadow-xs font-mono"
          />
        )}

        {(searchQuery || affiliateSearch) && (
          <DaButton
            iconOnly
            icon="close"
            label="Clear search"
            title="Clear search"
            variant="ghost"
            size="sm"
            onClick={onClearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full text-neutral-400 hover:bg-neutral-200 hover:text-neutral-800"
          />
        )}
      </div>

      <Inline
        gap="xs"
        className="max-w-full overflow-x-auto scrollbar-none bg-surface-muted p-1.5 rounded-2xl text-xs font-semibold shrink-0 border border-border"
      >
        <DaButton
          variant={marketplaceTab === "products" ? "tabActive" : "tab"}
          size="sm"
          prefixIcon="shopping-bag"
          onClick={onShowProducts}
          className="shrink-0 rounded-xl px-4 py-2"
        >
          <span>All Products</span>
          <span className="rounded-full bg-neutral-200/80 px-1.5 py-0.2 text-[11px] font-medium text-neutral-700">
            {productCount}
          </span>
        </DaButton>

        <DaButton
          variant={marketplaceTab === "storefronts" ? "tabActive" : "tab"}
          size="sm"
          prefixIcon="store"
          onClick={onShowStorefronts}
          className="shrink-0 rounded-xl px-4 py-2"
        >
          <span>{storefrontTabLabel}</span>
          <span className="rounded-full bg-primary-muted px-2 py-0.2 text-[11px] font-bold text-primary">
            {affiliateCount} Stores
          </span>
        </DaButton>
      </Inline>
    </Stack>
  );
}
