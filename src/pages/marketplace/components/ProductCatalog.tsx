import { Check, SlidersHorizontal } from "lucide-react";
import type { Product, ProductCategory, ViewMode } from "../../../types";
import { useDropdown } from "../../../hooks/useDropdown";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { DaEmptyState } from "../../../components/composite";
import { ProductCard } from "./product-catalog/ProductCard";

type SortBy = "popular" | "commission" | "price-asc" | "price-desc";

interface ProductCatalogProps {
  products: Product[];
  categories: ProductCategory[];
  selectedCategory: ProductCategory;
  sortBy: SortBy;
  searchQuery: string;
  savedProductIds: string[];
  onSelectCategory: (category: ProductCategory) => void;
  onSortChange: (sort: SortBy) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  onToggleSave: (productId: string) => void;
  onApplyToPromote: (product: Product) => void;
  onBuyFromAffiliate: (product: Product) => void;
}

const sortLabels: Record<SortBy, string> = {
  popular: "Popular",
  commission: "Highest Commission",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

export function ProductCatalog({
  products,
  categories,
  selectedCategory,
  sortBy,
  searchQuery,
  savedProductIds,
  onSelectCategory,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onNavigate,
  onToggleSave,
  onApplyToPromote,
  onBuyFromAffiliate,
}: ProductCatalogProps) {
  const sortMenu = useDropdown();

  return (
    <div>
      <Inline gap="sm" className="overflow-x-auto pb-2 scrollbar-none mb-6">
        {categories.map((cat) => (
          <DaButton
            key={cat}
            variant={selectedCategory === cat ? "tabActive" : "tab"}
            size="none"
            onClick={() => onSelectCategory(cat)}
            className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium"
          >
            {cat}
          </DaButton>
        ))}
      </Inline>

      <Stack
        gap="sm"
        className="items-start sm:flex-row sm:items-center sm:justify-between pb-4 mb-6 border-b border-border-soft text-xs"
      >
        <Inline gap="sm" className="text-neutral-500">
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span>Showing {products.length} published products</span>
          {searchQuery && <span>· Matching "{searchQuery}"</span>}
        </Inline>

        <div className="relative shrink-0" ref={sortMenu.ref}>
          <DaButton
            variant="ghost"
            size="none"
            suffixIcon="chevron-down"
            onClick={sortMenu.toggle}
            className="font-medium text-neutral-700 hover:text-text-primary"
          >
            <span>Sort by:</span>
            <span className="font-semibold text-text-primary">
              {sortLabels[sortBy]}
            </span>
          </DaButton>

          {sortMenu.open && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-xl shadow-lg p-1.5 z-40">
              {(Object.keys(sortLabels) as SortBy[]).map((id) => (
                <DaButton
                  key={id}
                  variant="ghost"
                  size="none"
                  fullWidth
                  onClick={() => {
                    onSortChange(id);
                    sortMenu.close();
                  }}
                  className={`justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                    sortBy === id
                      ? "bg-switch-active text-primary"
                      : "text-neutral-700 hover:bg-neutral-50"
                  }`}
                >
                  <span>{sortLabels[id]}</span>
                  {sortBy === id && (
                    <Check className="w-3 h-3 text-primary" />
                  )}
                </DaButton>
              ))}
            </div>
          )}
        </div>
      </Stack>

      {products.length === 0 ? (
        <DaEmptyState
          icon="shopping-bag"
          title="No products found"
          description="Try searching for a different keyword or category."
          actionLabel="Reset Filters"
          onAction={onResetFilters}
          className="py-20"
        />
      ) : (
        <Grid gap="lg" className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const isSaved = savedProductIds.includes(product.id);
            return (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={isSaved}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
                onToggleSave={onToggleSave}
                onApplyToPromote={onApplyToPromote}
                onBuyFromAffiliate={onBuyFromAffiliate}
              />
            );
          })}
        </Grid>
      )}
    </div>
  );
}
