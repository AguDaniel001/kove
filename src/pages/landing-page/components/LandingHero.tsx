import {
  ArrowUpRight,
  Layers,
  Share2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { ViewMode } from "../../../types";
import { Cluster, Grid, Inline, Section, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

export function LandingHero({
  onNavigate,
}: {
  onNavigate: (view: ViewMode) => void;
}) {
  return (
    <Section
      container="wide"
      padding="none"
      className="pt-12 pb-20 lg:pt-16 lg:pb-24 lg:px-8"
    >
      <Grid
        gap="2xl"
        className="grid-cols-1 lg:grid-cols-12 lg:gap-8 items-center"
      >
        <Stack gap="xl" className="lg:col-span-7">
          <Stack gap="md">
            <DaText variant="heroTitle">
              Digital products.
              <br />
              Real opportunities.
            </DaText>
            <DaText variant="heroSubtitle">
              Creators and affiliates selling digital products together.
            </DaText>
          </Stack>

          <Cluster gap="md" className="gap-3">
            <DaButton
              size="lg"
              onClick={() => onNavigate("marketplace")}
              suffixIcon="arrow-right"
              className="group"
            >
              Get started
            </DaButton>
            <DaButton
              variant="secondary"
              size="lg"
              onClick={() => {
                const el = document.getElementById("how-it-works");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn more
            </DaButton>
          </Cluster>

          <Grid
            gap="lg"
            className="grid-cols-1 sm:grid-cols-3 pt-10 border-t border-border-soft"
          >
            <Stack
              onClick={() => onNavigate("creator-studio")}
              gap="sm"
              className="group cursor-pointer p-2 -m-2 rounded-xl hover:bg-white hover:shadow-xs transition-all"
            >
              <Inline
                justify="center"
                className="w-9 h-9 rounded-lg bg-primary-muted text-primary"
              >
                <Layers className="w-4 h-4" />
              </Inline>
              <DaText
                variant="itemTitle"
                tag="h3"
                className="flex flex-row items-center gap-1 group-hover:text-primary"
              >
                For Creators
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </DaText>
              <DaText variant="bodyMuted" className="leading-normal">
                Sell digital products.
              </DaText>
            </Stack>

            <Stack
              onClick={() => onNavigate("affiliate-dashboard")}
              gap="sm"
              className="group cursor-pointer p-2 -m-2 rounded-xl hover:bg-white hover:shadow-xs transition-all"
            >
              <Inline
                justify="center"
                className="w-9 h-9 rounded-lg bg-primary-muted text-primary"
              >
                <Share2 className="w-4 h-4" />
              </Inline>
              <DaText
                variant="itemTitle"
                tag="h3"
                className="flex flex-row items-center gap-1 group-hover:text-primary"
              >
                For Affiliates
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </DaText>
              <DaText variant="bodyMuted" className="leading-normal">
                Promote products, earn commissions.
              </DaText>
            </Stack>

            <Stack
              onClick={() => onNavigate("library")}
              gap="sm"
              className="group cursor-pointer p-2 -m-2 rounded-xl hover:bg-white hover:shadow-xs transition-all"
            >
              <Inline
                justify="center"
                className="w-9 h-9 rounded-lg bg-primary-muted text-primary"
              >
                <ShieldCheck className="w-4 h-4" />
              </Inline>
              <DaText
                variant="itemTitle"
                tag="h3"
                className="flex flex-row items-center gap-1 group-hover:text-primary"
              >
                For Everyone
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </DaText>
              <DaText variant="bodyMuted" className="leading-normal">
                Buy and read securely.
              </DaText>
            </Stack>
          </Grid>
        </Stack>

        <Inline justify="center" className="lg:col-span-5">
          <div className="relative w-full max-w-lg">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-neutral-100 shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-border-card aspect-[4/4.2]">
              <img
                src="/images/photo-1517842645767-c639042777db-w1000.jpg"
                alt="Minimal workspace with laptop and notebook"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

              <Inline
                justify="between"
                className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-white/80 shadow-lg"
              >
                <Inline gap="md" className="gap-3">
                  <Inline
                    justify="center"
                    className="w-10 h-10 rounded-xl bg-primary-muted text-primary"
                  >
                    <TrendingUp className="w-5 h-5" />
                  </Inline>
                  <div>
                    <DaText variant="metaStrong" color="primary">
                      Affiliate commission
                    </DaText>
                    <DaText variant="bodySmall" tag="p">
                      20% on every sale
                    </DaText>
                  </div>
                </Inline>
              </Inline>
            </div>
          </div>
        </Inline>
      </Grid>
    </Section>
  );
}
