import { Check } from "lucide-react";
import type { AffiliateProfile } from "../../../../types";
import { Cluster, Inline, Stack } from "@/layout";
import { DaText } from "../../../../components/ui";

export function StorefrontHero({ storefront }: { storefront: AffiliateProfile }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-card bg-cta text-white shadow-xs">
      {storefront.bannerUrl && <img src={storefront.bannerUrl} alt={storefront.storefrontTitle} className="h-48 w-full object-cover opacity-25 sm:h-56" />}
      <div className="absolute inset-0 bg-gradient-to-t from-cta via-cta/70 to-transparent" />
      <Stack gap="none" justify="end" className="absolute inset-0 p-6 sm:p-8">
        <Stack gap="md" justify="between" className="sm:flex-row sm:items-end">
          <Inline gap="md">
            <img src={storefront.avatar} alt={storefront.name} className="h-16 w-16 rounded-2xl border-2 border-white/20 object-cover shadow-lg sm:h-20 sm:w-20" />
            <div>
              <Cluster gap="sm">
                <DaText variant="valueMono" tag="span" color="success" className="rounded bg-white/10 px-2 py-0.5 text-xs font-bold text-emerald-400">{storefront.username}</DaText>
                {storefront.verified && (
                  <DaText variant="metaSm" tag="span" color="success" className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-950/70 px-2 py-0.5 font-semibold text-emerald-300">
                    <Check className="h-3 w-3" /> Verified Curator Store
                  </DaText>
                )}
                <DaText variant="metaSm" tag="span" color="muted" className="rounded-full bg-white/10 px-2 py-0.5 text-neutral-300">{storefront.niche}</DaText>
              </Cluster>
              <DaText variant="pageTitle" color="white" className="mt-1">{storefront.storefrontTitle}</DaText>
              <DaText variant="bodyMuted" className="mt-1 max-w-xl text-neutral-300">{storefront.storefrontTagline}</DaText>
            </div>
          </Inline>
        </Stack>
      </Stack>
    </div>
  );
}
