import { Star } from "lucide-react";
import type { Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface ProductPurchasePanelProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: () => void;
  onApplyToPromote: (product: Product) => void;
  onOpenStores: () => void;
}

export function ProductPurchasePanel({
  product,
  isSaved,
  onToggleSave,
  onApplyToPromote,
  onOpenStores,
}: ProductPurchasePanelProps) {
  return (
    <Stack gap="lg" className="lg:col-span-6">
      <div>
        <DaText
          variant="overline"
          tag="div"
          color="tertiary"
          className="mb-1.5 text-xs font-semibold text-neutral-500"
        >
          {product.subCategory} · {product.format}
        </DaText>
        <DaText variant="pageTitle" className="text-2xl sm:text-3xl">
          {product.title}
        </DaText>

        <Inline align="baseline" gap="md" className="mt-3">
          <DaText variant="priceLg" className="text-2xl sm:text-3xl">
            ₦{product.price.toLocaleString()}
          </DaText>
          <DaText
            variant="bodyStrong"
            tag="span"
            color="brand"
            className="rounded-md bg-primary-muted px-2.5 py-0.5 text-sm font-semibold"
          >
            {product.commissionRate}% affiliate commission
          </DaText>
        </Inline>

        <Inline gap="sm" className="mt-4 text-xs text-neutral-600">
          <Inline gap="none" className="text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <DaText variant="valueSm" tag="span" className="ml-1">
              {product.rating}
            </DaText>
          </Inline>
          <DaText variant="metaSm" tag="span" color="soft">
            ·
          </DaText>
          <DaText variant="metaSm" tag="span">
            ({product.reviewCount} verified reviews)
          </DaText>
          <DaText variant="metaSm" tag="span" color="soft">
            ·
          </DaText>
          <DaText
            variant="metaSm"
            tag="span"
            color="success"
            className="font-medium"
          >
            {product.salesCount}+ units sold
          </DaText>
        </Inline>
      </div>

      <DaText variant="bodyRelaxed" className="text-sm text-neutral-600">
        {product.description}
      </DaText>

      <DaText variant="bodySmall">
        Purchases are completed through an affiliate storefront.
      </DaText>

      <Stack gap="md" className="gap-3 pt-1">
        <DaButton
          size="lg"
          prefixIcon="store"
          onClick={onOpenStores}
          className="w-full rounded-xl px-5 py-3.5 text-sm shadow-xs"
        >
          Buy from Affiliate Storefront (₦{product.price.toLocaleString()})
        </DaButton>

        <Inline gap="md" className="gap-3">
          <DaButton
            variant="brandSoft"
            size="sm"
            prefixIcon="link-2"
            onClick={() => onApplyToPromote(product)}
            className="flex-1 rounded-xl px-4 py-2.5"
          >
            Apply to Promote ({product.commissionRate}%)
          </DaButton>

          <DaButton
            iconOnly
            icon="bookmark"
            label={isSaved ? "Saved to collection" : "Save for later"}
            title={isSaved ? "Saved to collection" : "Save for later"}
            variant={isSaved ? "brand" : "secondary"}
            size="md"
            onClick={onToggleSave}
            className="rounded-xl p-2.5"
          />
        </Inline>
      </Stack>
    </Stack>
  );
}
