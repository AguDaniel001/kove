import type { Product, ViewMode } from "../../../../types";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  onToggleSave: (productId: string) => void;
  onApplyToPromote: (product: Product) => void;
  onBuyFromAffiliate: (product: Product) => void;
}

export function ProductCard({
  product, isSaved, onSelectProduct, onNavigate, onToggleSave, onApplyToPromote, onBuyFromAffiliate,
}: ProductCardProps) {
  const openProduct = () => {
    onSelectProduct(product);
    onNavigate("product-detail");
  };
  return (
    <Stack gap="none" justify="between" className="group overflow-hidden rounded-2xl border border-border-card bg-white transition-all hover:border-neutral-300 hover:shadow-md">
      <div>
        <div onClick={openProduct} className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-neutral-100">
          <img src={product.coverImage} alt={product.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
          <DaText variant="metaMono" tag="div" color="white" className="absolute left-2.5 top-2.5 rounded-md bg-black/70 px-2 py-0.5 text-[10px] backdrop-blur-xs">{product.format}</DaText>
          <DaButton iconOnly icon="bookmark" label={isSaved ? "Remove from saved" : "Save for later"} title={isSaved ? "Remove from saved" : "Save for later"} variant={isSaved ? "brand" : "soft"} size="sm"
            onClick={(event) => { event.stopPropagation(); onToggleSave(product.id); }} className="absolute right-2.5 top-2.5 rounded-full backdrop-blur-xs" />
        </div>
        <div className="p-4">
          <DaText variant="bodySmall" tag="div" color="muted" className="mb-1 font-medium">{product.subCategory} · {product.format}</DaText>
          <DaText variant="itemTitle" tag="h3" onClick={openProduct} className="line-clamp-1 cursor-pointer transition-colors group-hover:text-primary">{product.title}</DaText>
          <DaText variant="bodySmall" className="mt-0.5">by {product.creatorName} ({product.creatorHandle})</DaText>
        </div>
      </div>
      <Stack gap="md" className="gap-3 border-t border-border-subtle bg-surface-raised p-4 pt-3">
        <Inline gap="none" justify="between">
          <div>
            <DaText variant="value" tag="div">₦{product.price.toLocaleString()}</DaText>
            <DaText variant="metaStrong" tag="div" color="brand" className="text-[11px]">{product.commissionRate}% affiliate commission</DaText>
          </div>
          <DaText variant="metaSm" tag="span" className="font-medium">{product.salesCount}+ sold</DaText>
        </Inline>
        <Grid gap="sm" className="grid-cols-2">
          <DaButton type="button" variant="brandSoft" size="2xs" prefixIcon="link-2" onClick={(event) => { event.stopPropagation(); onApplyToPromote(product); }} className="justify-center rounded-xl px-2 py-2.5 text-[11px] font-bold" title={`Apply to promote and earn ${product.commissionRate}% commission`}>
            <span className="truncate">Apply to Promote</span>
          </DaButton>
          <DaButton type="button" variant="primary" size="2xs" prefixIcon="store" onClick={(event) => { event.stopPropagation(); onBuyFromAffiliate(product); }} className="justify-center rounded-xl px-2 py-2.5 text-[11px] font-bold" title="Cannot buy directly from creator. Choose an affiliate store to purchase.">
            <span className="truncate">Buy from Affiliate</span>
          </DaButton>
        </Grid>
      </Stack>
    </Stack>
  );
}
