/**
 * AffiliateOverviewSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Earnings curve and top active promotion contracts.
 * ─────────────────────────────────────────────────────────────
 */

import { DaIcon, DaText } from "../../ui";
import { Grid, Inline, Stack } from "@/layout";
import { AFFILIATE_EARNINGS_CHART } from "./affiliate.data";
import type { AffiliateOverviewSectionProps } from "./affiliate.types";
import { getLineChartGeometry } from "../chartGeometry";

const chartWidth = 500;
const chartHeight = 160;
const paddingX = 30;
const paddingY = 20;
const maxVal = 2000;
const minVal = 0;

export function AffiliateOverviewSection({
  applications,
  approvedCount,
}: AffiliateOverviewSectionProps) {
  const { points, path: pathD } = getLineChartGeometry(
    AFFILIATE_EARNINGS_CHART,
    chartWidth,
    chartHeight,
    paddingX,
    paddingY,
    maxVal,
    minVal,
  );

  const approvedApplications = applications
    .filter((application) => application.status === "approved")
    .slice(0, 3);

  return (
    <Grid gap="xl" className="grid-cols-1 lg:grid-cols-12 items-start">
      {/* Left: Earnings Curve Chart */}
      <Stack gap="md" className="lg:col-span-7 bg-surface p-6 rounded-3xl border border-border-card shadow-xs">
        <DaText variant="sectionTitleSm" tag="h3" className="text-text-primary">
          Earnings Overview
        </DaText>

        {/* SVG Chart */}
        <div className="relative pt-4">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-44 overflow-visible"
          >
            <defs>
              <linearGradient id="affiliateGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0.15"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0.0"
                />
              </linearGradient>
            </defs>

            <line
              x1="0"
              y1="30"
              x2={chartWidth}
              y2="30"
              stroke="var(--color-border-subtle)"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="80"
              x2={chartWidth}
              y2="80"
              stroke="var(--color-border-subtle)"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="130"
              x2={chartWidth}
              y2="130"
              stroke="var(--color-border-subtle)"
              strokeDasharray="4 4"
            />

            <path
              d={`${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`}
              fill="url(#affiliateGrad)"
            />

            <path
              d={pathD}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {points.map((point, index) => (
              <g key={index} className="group cursor-pointer">
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="var(--color-surface)"
                  stroke="var(--color-primary)"
                  strokeWidth="2.5"
                  className="transition-transform group-hover:scale-150"
                />
              </g>
            ))}
          </svg>

          <Inline justify="between" gap="none" className="text-[11px] text-text-muted mt-2 px-1">
            {AFFILIATE_EARNINGS_CHART.map((entry, index) => (
              <span key={index}>{entry.label}</span>
            ))}
          </Inline>
        </div>
      </Stack>

      {/* Right: Top Performing Products */}
      <Stack gap="md" className="lg:col-span-5 bg-surface p-6 rounded-3xl border border-border-card shadow-xs">
        <Inline justify="between" gap="none">
          <DaText variant="sectionTitleSm" tag="h3" className="text-text-primary">
            Top Active Products
          </DaText>
          <DaText variant="metaSm" className="text-text-muted">
            {approvedCount} active
          </DaText>
        </Inline>

        <div className="divide-y divide-border-subtle">
          {approvedApplications.map((application) => (
            <Inline
              key={application.id}
              justify="between"
              gap="none"
              className="py-3.5 first:pt-0"
            >
              <Inline gap="md" className="gap-3">
                <img
                  src="/images/photo-1544716278-ca5e3f4abd8c-w120.jpg"
                  alt="Product"
                  className="w-10 h-10 rounded-xl object-cover bg-neutral-100 border border-border"
                />
                <div>
                  <DaText variant="titleMd" tag="h4" className="text-text-primary line-clamp-1">
                    {application.productTitle}
                  </DaText>
                  <DaText variant="metaSm" className="text-text-muted">
                    {application.clicks} clicks · {application.commissionRate}%
                    rate
                  </DaText>
                </div>
              </Inline>
              <div className="text-right">
                <span className="text-xs font-bold text-emerald-700 tabular-nums">
                  ₦{application.earnings.toLocaleString()}
                </span>
              </div>
            </Inline>
          ))}
        </div>

      </Stack>
    </Grid>
  );
}
