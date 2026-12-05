import { Check, Star } from "lucide-react";
import type { AffiliateProfile, Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";
import { DaModal } from "../../../components/ui/modal/DaModal";
import { DaModalHeader } from "../../../components/composite";

interface AffiliateStoresModalProps {
  product: Product;
  stores: AffiliateProfile[];
  onClose: () => void;
  onSelectAffiliate: (affiliateHandle: string) => void;
}

export function AffiliateStoresModal({
  product,
  stores,
  onClose,
  onSelectAffiliate,
}: AffiliateStoresModalProps) {
  return (
    <DaModal
      open
      onClose={onClose}
      labelledBy="affiliate-stores-title"
      showClose={false}
      size="lg"
      className="max-w-xl rounded-2xl p-0 text-xs"
    >
      <DaModalHeader
        title="Choose a Storefront"
        titleId="affiliate-stores-title"
        description="Select a storefront to complete your purchase."
        onClose={onClose}
      />
      <Stack gap="md" className="gap-5 p-6 sm:p-7">

        <Stack gap="md" className="gap-3 max-h-[300px] overflow-y-auto pr-1">
          {stores.map((aff) => (
            <Inline
              key={aff.id}
              justify="between"
              gap="md"
              className="gap-3 p-3.5 rounded-xl border border-neutral-200 hover:border-neutral-400 bg-white hover:bg-neutral-50 transition-all"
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
                      <span className="bg-primary-muted text-primary p-0.5 rounded-full">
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
                    {aff.name} · {aff.audienceReach}
                  </DaText>
                </div>
              </Inline>

              <DaButton
                size="sm"
                prefixIcon="store"
                onClick={() => onSelectAffiliate(aff.username)}
                className="shrink-0 rounded-lg px-3.5 py-2 shadow-xs"
              >
                Buy via {aff.username}
              </DaButton>
            </Inline>
          ))}
        </Stack>
      </Stack>
    </DaModal>
  );
}
