import { Search } from "lucide-react";
import type { Product } from "../../types";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../ui";

type ShowcaseScreen = "all" | "landing" | "marketplace" | "earnings";

export function MobileShowcasePhones({
  products,
  activeScreen,
}: {
  products: Product[];
  activeScreen: ShowcaseScreen;
}) {
  return (
        <Grid gap="lg" className="grid-cols-1 md:grid-cols-3 justify-items-center">
          {/* Phone 1: Mobile Landing */}
          {(activeScreen === 'all' || activeScreen === 'landing') && (
            <Stack justify="between" gap="none" className="w-[310px] h-[620px] bg-surface text-text-primary rounded-[2.5rem] p-3 shadow-2xl border-4 border-neutral-700 overflow-hidden relative">
              <div className="w-32 h-4 bg-neutral-900 rounded-full mx-auto mb-2 shrink-0" />

              <Stack gap="md" className="gap-3 px-3 pt-2 flex-1 overflow-y-auto">
                <Inline justify="between" gap="none">
                  <DaText tag="span" variant="bodyStrong" className="tracking-tight text-text-primary">KOVE</DaText>
                  <DaText tag="span" variant="metaSm" className="text-neutral-400">Network</DaText>
                </Inline>

                <div className="pt-2">
                  <DaText variant="headlineMd" tag="h3" className="tracking-tight text-text-primary leading-snug">
                    Digital products.
                    <br />
                    Real opportunities.
                  </DaText>
                  <DaText variant="bodySmall" className="text-neutral-500 mt-1 leading-relaxed">
                    Join creators and affiliates.
                  </DaText>
                </div>

                <Inline gap="sm" className="pt-1">
                  <DaButton size="sm" className="flex-1 rounded-lg py-2 text-[11px]">
                    Get started
                  </DaButton>
                  <DaButton variant="secondary" size="sm" className="flex-1 rounded-lg py-2 text-[11px]">
                    Learn more
                  </DaButton>
                </Inline>

                <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 relative mt-2 border border-neutral-200">
                  <img
                    src="/images/photo-1517842645767-c639042777db-w600.jpg"
                    alt="Desk"
                    className="w-full h-full object-cover"
                  />
                  <Inline justify="between" gap="none" className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-xs p-1.5 rounded-lg text-[10px]">
                    <DaText tag="span" variant="bodySmall" className="text-neutral-800">Affiliate Splits</DaText>
                    <DaText tag="span" variant="bodyStrong" className="text-primary">20% Flat</DaText>
                  </Inline>
                </div>
              </Stack>

              <div className="w-24 h-1 bg-neutral-300 rounded-full mx-auto my-1 shrink-0" />
            </Stack>
          )}

          {/* Phone 2: Mobile Marketplace */}
          {(activeScreen === 'all' || activeScreen === 'marketplace') && (
            <Stack justify="between" gap="none" className="w-[310px] h-[620px] bg-surface text-text-primary rounded-[2.5rem] p-3 shadow-2xl border-4 border-neutral-700 overflow-hidden relative">
              <div className="w-32 h-4 bg-neutral-900 rounded-full mx-auto mb-2 shrink-0" />

              <Stack gap="md" className="gap-3 px-2 pt-1 flex-1 overflow-y-auto">
                <Inline justify="between" gap="none">
                  <DaText tag="span" variant="bodyStrong" className="tracking-tight text-text-primary">Marketplace</DaText>
                  <div className="w-5 h-5 rounded-full bg-neutral-100 border border-neutral-300" />
                </Inline>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    disabled
                    placeholder="Search products..."
                    className="w-full pl-8 pr-3 py-1.5 bg-neutral-100 rounded-lg text-[11px] border border-neutral-200"
                  />
                </div>

                <Inline gap="xs" className="overflow-x-auto pb-1 text-[10px]">
                  <DaText tag="span" variant="metaSm" className="px-2.5 py-1 bg-neutral-900 text-white rounded-md whitespace-nowrap">All</DaText>
                  <DaText tag="span" variant="metaSm" className="px-2.5 py-1 bg-neutral-100 text-neutral-600 rounded-md whitespace-nowrap">Courses</DaText>
                  <DaText tag="span" variant="metaSm" className="px-2.5 py-1 bg-neutral-100 text-neutral-600 rounded-md whitespace-nowrap">eBooks</DaText>
                  <DaText tag="span" variant="metaSm" className="px-2.5 py-1 bg-neutral-100 text-neutral-600 rounded-md whitespace-nowrap">Templates</DaText>
                </Inline>

                <Stack gap="sm" className="gap-2.5 pt-1">
                  {products.slice(0, 2).map((p) => (
                    <Inline key={p.id} gap="sm" className="gap-2.5 p-2.5 rounded-xl border border-neutral-200 bg-neutral-50/50">
                      <img
                        src={p.coverImage}
                        alt={p.title}
                        className="w-16 h-14 rounded-lg object-cover bg-neutral-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <DaText tag="span" variant="metaSm" className="text-neutral-400 block">{p.subCategory}</DaText>
                        <DaText tag="h4" variant="cardTitleSm" className="text-neutral-900 truncate">{p.title}</DaText>
                        <Inline justify="between" gap="none" className="mt-1">
                          <DaText tag="span" variant="metaStrong" className="text-neutral-900 tabular-nums">₦{p.price.toLocaleString()}</DaText>
                          <DaText tag="span" variant="metaSm" className="text-primary">{p.commissionRate}% comm</DaText>
                        </Inline>
                      </div>
                    </Inline>
                  ))}
                </Stack>
              </Stack>

              <div className="w-24 h-1 bg-neutral-300 rounded-full mx-auto my-1 shrink-0" />
            </Stack>
          )}

          {/* Phone 3: Mobile Earnings */}
          {(activeScreen === 'all' || activeScreen === 'earnings') && (
            <Stack justify="between" gap="none" className="w-[310px] h-[620px] bg-surface text-text-primary rounded-[2.5rem] p-3 shadow-2xl border-4 border-neutral-700 overflow-hidden relative">
              <div className="w-32 h-4 bg-neutral-900 rounded-full mx-auto mb-2 shrink-0" />

              <Stack gap="md" className="px-2 pt-1 flex-1 overflow-y-auto">
                <Inline justify="between" gap="none">
                  <DaText tag="span" variant="bodyStrong" className="tracking-tight text-text-primary">My Earnings</DaText>
                  <DaText tag="span" variant="metaSm" className="text-emerald-800 bg-primary-muted px-2 py-0.5 rounded">Active</DaText>
                </Inline>

                <Stack gap="md" className="p-4 bg-neutral-900 text-white rounded-2xl">
                  <div>
                    <DaText tag="span" variant="metaSm" className="text-neutral-400 block">Available Balance</DaText>
                    <div className="text-2xl font-bold tracking-tight tabular-nums">₦4,850</div>
                  </div>
                  <DaButton variant="brand" size="sm" fullWidth className="rounded-lg py-2 text-[11px]">
                    Request Payout
                  </DaButton>
                </Stack>

                <div>
                  <DaText variant="cardTitleSm" tag="h4" className="text-text-primary mb-2">Commission History</DaText>
                  <Stack gap="sm" className="gap-2 text-xs divide-y divide-neutral-100">
                    <Inline justify="between" gap="none" className="pt-2">
                      <div>
                        <strong className="text-[11px] text-neutral-900 block">Sale Commission</strong>
                        <DaText tag="span" variant="metaSm" className="text-neutral-400">Apr 24, 2025</DaText>
                      </div>
                      <DaText tag="span" variant="metaStrong" className="text-emerald-700 tabular-nums">+₦2,000</DaText>
                    </Inline>

                    <Inline justify="between" gap="none" className="pt-2">
                      <div>
                        <strong className="text-[11px] text-neutral-900 block">Sale Commission</strong>
                        <DaText tag="span" variant="metaSm" className="text-neutral-400">Apr 22, 2025</DaText>
                      </div>
                      <DaText tag="span" variant="metaStrong" className="text-emerald-700 tabular-nums">+₦2,400</DaText>
                    </Inline>

                    <Inline justify="between" gap="none" className="pt-2">
                      <div>
                        <strong className="text-[11px] text-neutral-900 block">Bank Payout (GTBank)</strong>
                        <DaText tag="span" variant="metaSm" className="text-neutral-400">Apr 16, 2025</DaText>
                      </div>
                      <DaText tag="span" variant="metaStrong" className="text-red-600 tabular-nums">-₦10,000</DaText>
                    </Inline>
                  </Stack>
                </div>
              </Stack>

              <div className="w-24 h-1 bg-neutral-300 rounded-full mx-auto my-1 shrink-0" />
            </Stack>
          )}
        </Grid>
  );
}
