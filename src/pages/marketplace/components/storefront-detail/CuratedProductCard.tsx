import type { Product, ViewMode } from "../../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../../components/ui";

interface Props {
  product: Product;
  isSaved: boolean;
  storefrontUsername: string;
  onToggleSave: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  onApply: (product: Product) => void;
  onBuy: (product: Product) => void;
}

export function CuratedProductCard({ product, isSaved, storefrontUsername, onToggleSave, onSelectProduct, onNavigate, onApply, onBuy }: Props) {
  return (
    <Stack gap="none" justify="between" className="group overflow-hidden rounded-2xl border border-border-card bg-white transition-all hover:border-neutral-300 hover:shadow-md">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
          <img src={product.coverImage} alt={product.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
          <DaText variant="metaMono" tag="div" color="white" className="absolute left-2.5 top-2.5 rounded-md bg-black/70 px-2 py-0.5 text-[10px] backdrop-blur-xs">{product.format}</DaText>
          <DaButton iconOnly icon="bookmark" label={isSaved ? "Remove from saved" : "Save for later"} title={isSaved ? "Remove from saved" : "Save for later"} variant={isSaved ? "brand" : "soft"} size="sm" onClick={(event) => { event.stopPropagation(); onToggleSave(product.id); }} className="absolute right-2.5 top-2.5 rounded-full backdrop-blur-xs" />
        </div>
        <div className="p-4">
          <DaText variant="bodySmall" tag="div" color="muted" className="mb-1 font-medium">{product.subCategory}</DaText>
          <DaText variant="itemTitle" tag="h3" onClick={() => { onSelectProduct(product); onNavigate("product-detail"); }} className="line-clamp-1 cursor-pointer transition-colors group-hover:text-primary">{product.title}</DaText>
          <DaText variant="bodySmall" className="mt-0.5">Created by {product.creatorName} ({product.creatorHandle})</DaText>
        </div>
      </div>
      <Stack gap="md" className="gap-3 border-t border-border-subtle bg-surface-raised p-4 pt-3">
        <DaText variant="value" tag="div" className="text-base">₦{product.price.toLocaleString()}</DaText>
        <Inline gap="sm">
          <DaButton variant="brandSoft" size="xs" prefixIcon="link-2" onClick={() => onApply(product)} className="flex-1 rounded-xl px-3 py-2">Promote</DaButton>
          <DaButton variant="primary" size="xs" prefixIcon="store" onClick={() => onBuy(product)} className="flex-2 rounded-xl px-3 py-2">Buy via {storefrontUsername}</DaButton>
        </Inline>
      </Stack>
    </Stack>
  );
}
