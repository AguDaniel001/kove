import { Check, Star } from "lucide-react";
import { Cluster, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../ui";
import type { DaStorefrontCardProps } from "./DaStorefrontCard.types";

export function DaStorefrontCard({
  affiliate,
  products,
  onOpen,
}: DaStorefrontCardProps) {
  const curated = products
    .filter((product) => affiliate.curatedProductIds.includes(product.id))
    .slice(0, 3);

  return (
    <Stack
      onClick={() => onOpen(affiliate)}
      gap="none"
      justify="between"
      className="group cursor-pointer overflow-hidden rounded-2xl border border-border-card bg-white transition-all hover:border-neutral-300 hover:shadow-md"
    >
      <div>
        <div className="relative h-32 overflow-hidden bg-cta">
          {affiliate.bannerUrl && (
            <img
              src={affiliate.bannerUrl}
              alt={affiliate.storefrontTitle}
              className="h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <Inline gap="sm" className="absolute right-3 top-3">
            <DaText
              variant="metaSm"
              tag="span"
              color="white"
              className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 font-semibold backdrop-blur-md"
            >
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {affiliate.rating}
            </DaText>
          </Inline>
        </div>

        <div className="relative p-5 pt-0">
          <Inline align="end" justify="between" gap="none" className="-mt-8 mb-3">
            <div className="relative">
              <img
                src={affiliate.avatar}
                alt={affiliate.name}
                className="h-16 w-16 rounded-2xl border-4 border-white bg-white object-cover shadow-md"
              />
              {affiliate.verified && (
                <span
                  className="absolute -bottom-1 -right-1 rounded-full border-2 border-white bg-primary p-0.5 text-white"
                  title="Verified KOVE Curator"
                >
                  <Check className="h-3 w-3" />
                </span>
              )}
            </div>
            <DaText
              variant="valueMono"
              tag="span"
              className="rounded-lg bg-primary-muted px-2.5 py-1 text-xs font-bold text-primary"
            >
              {affiliate.username}
            </DaText>
          </Inline>

          <Stack gap="xs">
            <DaText
              variant="cardTitle"
              tag="h3"
              className="transition-colors group-hover:text-primary"
            >
              {affiliate.storefrontTitle}
            </DaText>
            <DaText variant="bodyMuted" className="font-medium">
              Curated by <strong className="text-text-primary">{affiliate.name}</strong> · {affiliate.niche}
            </DaText>
            <DaText variant="body" className="mt-2 line-clamp-2 leading-relaxed">
              {affiliate.storefrontTagline}
            </DaText>
          </Stack>

          <div className="mt-4 border-t border-border-subtle pt-3">
            <DaText
              variant="overline"
              tag="span"
              color="muted"
              className="mb-2 block text-[10px] font-semibold text-neutral-400"
            >
              Curated Stack ({affiliate.curatedProductIds.length} Products):
            </DaText>
            <Cluster gap="sm">
              {curated.map((product) => (
                <Inline
                  key={product.id}
                  gap="sm"
                  className="max-w-[150px] gap-1.5 truncate rounded-lg border border-border-card bg-notice px-2 py-1 text-[11px] font-medium text-neutral-700"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="truncate">{product.title}</span>
                </Inline>
              ))}
            </Cluster>
          </div>
        </div>
      </div>

      <Inline
        gap="none"
        justify="between"
        className="border-t border-border-card bg-surface-raised px-5 py-3.5"
      >
        <DaText variant="bodyMuted" tag="span" className="text-xs">
          {affiliate.audienceReach}
        </DaText>
        <DaButton
          type="button"
          variant="ghost"
          size="none"
          suffixIcon="arrow-right"
          className="font-bold text-primary transition-transform group-hover:translate-x-0.5"
        >
          Enter Storefront &amp; Buy
        </DaButton>
      </Inline>
    </Stack>
  );
}

export type { DaStorefrontCardProps } from "./DaStorefrontCard.types";
