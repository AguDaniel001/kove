import { Check, Star } from "lucide-react";
import type { AffiliateProfile, Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { DaModal } from "../../../components/ui/modal/DaModal";
import { DaModalHeader } from "../../../components/composite";

interface AvailableStoresModalProps {
  product: Product;
  affiliates: AffiliateProfile[];
  onClose: () => void;
  onVisitStorefront: (affiliate: AffiliateProfile) => void;
  onBuy: (product: Product, affiliateUsername: string) => void;
}

export function AvailableStoresModal({
  product,
  affiliates,
  onClose,
  onVisitStorefront,
  onBuy,
}: AvailableStoresModalProps) {
  return (
    <DaModal
      open
      onClose={onClose}
      labelledBy="available-stores-title"
      showClose={false}
      size="lg"
      className="max-w-xl rounded-2xl p-0 text-xs"
    >
      <DaModalHeader
        title="Available Stores"
        titleId="available-stores-title"
        description={<>Choose a storefront to purchase <strong>{product.title}</strong>.</>}
        onClose={onClose}
      />
      <Stack gap="md" className="gap-5 p-6 sm:p-7">

        <Inline
          gap="md"
          className="gap-3.5 p-3.5 bg-notice rounded-xl border border-neutral-200"
        >
          <img
            src={product.coverImage}
            alt={product.title}
            className="w-16 h-16 rounded-lg object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <DaText variant="itemTitle" className="truncate">
              {product.title}
            </DaText>
            <DaText variant="bodyMuted">
              Published by{" "}
              <strong className="text-text-primary">{product.creatorName}</strong>
            </DaText>
            <DaText variant="value" tag="div" className="mt-1">
              ₦{product.price.toLocaleString()}
            </DaText>
          </div>
        </Inline>

        <Stack gap="md" className="gap-3 max-h-[300px] overflow-y-auto pr-1">
          <DaText
            variant="overline"
            tag="span"
            color="muted"
            className="block text-[11px] font-semibold text-neutral-500"
          >
            Select Storefront to Buy ({affiliates.length} Available):
          </DaText>

          {affiliates.map((aff) => (
            <Stack
              key={aff.id}
              gap="md"
              justify="between"
              className="gap-3 p-3.5 rounded-xl border border-neutral-200 hover:border-neutral-400 bg-white hover:bg-neutral-50/50 transition-all sm:flex-row sm:items-center"
            >
              <Inline gap="md" className="gap-3">
                <img
                  src={aff.avatar}
                  alt={aff.name}
                  className="w-11 h-11 rounded-xl object-cover shrink-0 border border-neutral-200"
                />
                <div>
                  <Inline gap="sm" className="gap-1.5">
                    <DaText variant="valueMono" tag="span">
                      {aff.username}
                    </DaText>
                    {aff.verified && (
                      <span
                        className="bg-primary-muted text-primary p-0.5 rounded-full"
                        title="Verified Curator"
                      >
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                    <DaText
                      variant="metaSm"
                      tag="span"
                      color="warning"
                      className="flex items-center gap-0.5 font-semibold"
                    >
                      <Star className="w-2.5 h-2.5 fill-current" />
                      <span>{aff.rating}</span>
                    </DaText>
                  </Inline>
                  <DaText variant="itemTitle" tag="div" className="text-xs">
                    {aff.storefrontTitle}
                  </DaText>
                  <DaText variant="bodySmallMuted" tag="div">
                    Curated by {aff.name} · {aff.audienceReach}
                  </DaText>
                </div>
              </Inline>

              <Inline gap="sm" className="shrink-0 self-end sm:self-center">
                <DaButton
                  type="button"
                  variant="muted"
                  size="xs"
                  onClick={() => onVisitStorefront(aff)}
                  className="rounded-lg px-3 py-1.5"
                >
                  Visit Storefront
                </DaButton>

                <DaButton
                  type="button"
                  variant="primary"
                  size="xs"
                  prefixIcon="store"
                  onClick={() => onBuy(product, aff.username)}
                  className="rounded-lg px-3.5 py-1.5 shadow-xs"
                >
                  Buy via {aff.username}
                </DaButton>
              </Inline>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </DaModal>
  );
}
