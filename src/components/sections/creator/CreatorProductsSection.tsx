/**
 * CreatorProductsSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Creator product catalog split into products awaiting KOVE
 * review and products that are already published.
 * ─────────────────────────────────────────────────────────────
 */

import { Cluster, Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../ui";
import type { Product } from "../../../types";
import type { CreatorProductsSectionProps } from "./creator.types";

const PRODUCT_STATUS_STYLES = {
  published: "bg-emerald-50 text-emerald-700",
  in_review: "bg-amber-50 text-amber-700",
} as const;

const isInReview = (product: Product) =>
  (product.status ?? "published") === "in_review";

function ProductCard({ product }: { product: Product }) {
  const status = product.status ?? "published";

  return (
    <Stack
      gap="md"
      justify="between"
      className="gap-3 p-4 rounded-xl border border-border bg-surface-subtle"
    >
      <Inline align="start" gap="md" className="gap-3">
        <img
          src={product.coverImage}
          alt={product.title}
          className="w-14 h-14 rounded-lg object-cover shrink-0"
        />
        <div className="min-w-0 flex-1">
          <Cluster gap="sm" className="items-center">
            <span className="text-[10px] font-mono text-neutral-400">
              {product.format}
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${PRODUCT_STATUS_STYLES[status]}`}
            >
              {status === "in_review" ? "In Review" : "Published"}
            </span>
          </Cluster>
          <DaText variant="titleMd" tag="h4" className="truncate text-text-primary">
            {product.title}
          </DaText>
          <DaText variant="price" className="text-text-primary mt-0.5 tabular-nums">
            ₦{product.price.toLocaleString()}
          </DaText>
        </div>
      </Inline>

      <Inline
        justify="between"
        gap="none"
        className="text-[11px] text-neutral-500 pt-2 border-t border-neutral-200"
      >
        <span className="text-emerald-700 font-semibold">
          {product.commissionRate}% affiliate rate
        </span>
        <span>{product.salesCount} sold</span>
      </Inline>
    </Stack>
  );
}

export function CreatorProductsSection({
  products,
  onOpenCreateProduct,
}: CreatorProductsSectionProps) {
  const inReviewProducts = products.filter(isInReview);
  const publishedProducts = products.filter((product) => !isInReview(product));

  return (
    <Stack gap="lg">
      {inReviewProducts.length > 0 && (
        <Stack
          gap="md"
          className="bg-surface rounded-2xl border border-border-card p-6 shadow-xs animate-in fade-in duration-150"
        >
          <Inline justify="between" gap="none">
            <div>
              <DaText variant="sectionTitle" tag="h3" className="text-text-primary">
                In Review
              </DaText>
              <DaText variant="bodySmall" className="text-neutral-500">
                Products awaiting KOVE approval
              </DaText>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-amber-50 text-amber-700">
              {inReviewProducts.length} in review
            </span>
          </Inline>

          <Grid gap="md" className="grid-cols-1 md:grid-cols-2 pt-2">
            {inReviewProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Grid>
        </Stack>
      )}

      <Stack
        gap="md"
        className="bg-surface rounded-2xl border border-border-card p-6 shadow-xs animate-in fade-in duration-150"
      >
        <Inline justify="between" gap="none">
          <div>
            <DaText variant="sectionTitle" tag="h3" className="text-text-primary">
              Your Published Products
            </DaText>
            <DaText variant="bodySmall" className="text-neutral-500">
              Products distributed across KOVE affiliate storefronts
            </DaText>
          </div>
          <DaButton
            size="sm"
            onClick={onOpenCreateProduct}
            prefixIcon="plus"
            className="rounded-lg px-3.5 py-1.5"
          >
            Add Product
          </DaButton>
        </Inline>

        {publishedProducts.length === 0 ? (
          <DaText variant="bodySmall" className="text-neutral-500 pt-2">
            You haven't published any products yet.
          </DaText>
        ) : (
          <Grid
            gap="md"
            className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-2"
          >
            {publishedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Grid>
        )}
      </Stack>
    </Stack>
  );
}
