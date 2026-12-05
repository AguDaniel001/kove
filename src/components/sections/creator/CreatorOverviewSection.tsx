/**
 * CreatorOverviewSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Sales curve and live recent-activity feed.
 * ─────────────────────────────────────────────────────────────
 */

import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaIcon, DaText } from "../../ui";
import {
  CREATOR_CHART_DATA,
  CREATOR_CHART_HEIGHT,
  CREATOR_CHART_PADDING_X,
  CREATOR_CHART_PADDING_Y,
  CREATOR_CHART_WIDTH,
} from "./creator.data";
import type { CreatorOverviewSectionProps } from "./creator.types";
import { getLineChartGeometry } from "../chartGeometry";

const maxValue = Math.max(...CREATOR_CHART_DATA.map((entry) => entry.value));

export function CreatorOverviewSection({
  chartRange,
  onChartRangeChange,
  recentActivities,
}: CreatorOverviewSectionProps) {
  const { points, path: pathD } = getLineChartGeometry(
    CREATOR_CHART_DATA,
    CREATOR_CHART_WIDTH,
    CREATOR_CHART_HEIGHT,
    CREATOR_CHART_PADDING_X,
    CREATOR_CHART_PADDING_Y,
    maxValue,
  );

  return (
    <Grid className="grid-cols-1 lg:grid-cols-12 items-start" gap="xl">
      {/* Left: Sales Overview Chart */}
      <Stack gap="md" className="lg:col-span-7 bg-surface p-6 rounded-2xl border border-border-card shadow-xs">
        <Inline justify="between" gap="none">
          <div>
            <DaText variant="sectionTitleSm" tag="h3" className="text-text-primary">
              Sales Overview
            </DaText>
            <DaText variant="metaSm" className="text-neutral-400">
              Daily gross revenue curve
            </DaText>
          </div>
          <Inline gap="xs" className="bg-surface-subtle p-1 rounded-lg text-xs">
            <DaButton
              variant={chartRange === "7days" ? "tabActive" : "tab"}
              size="xs"
              onClick={() => onChartRangeChange("7days")}
              className="rounded-md px-2.5 py-1"
            >
              7 Days
            </DaButton>
            <DaButton
              variant={chartRange === "30days" ? "tabActive" : "tab"}
              size="xs"
              onClick={() => onChartRangeChange("30days")}
              className="rounded-md px-2.5 py-1"
            >
              30 Days
            </DaButton>
          </Inline>
        </Inline>

        {/* Chart Display */}
        <div className="relative pt-4">
          <svg
            viewBox={`0 0 ${CREATOR_CHART_WIDTH} ${CREATOR_CHART_HEIGHT}`}
            className="w-full h-44 overflow-visible"
          >
            <defs>
              <linearGradient id="creatorChartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[0, 0.33, 0.66, 1].map((pct, index) => {
              const y =
                CREATOR_CHART_PADDING_Y +
                pct * (CREATOR_CHART_HEIGHT - CREATOR_CHART_PADDING_Y * 2);
              return (
                <line
                  key={index}
                  x1={CREATOR_CHART_PADDING_X}
                  y1={y}
                  x2={CREATOR_CHART_WIDTH - CREATOR_CHART_PADDING_X}
                  y2={y}
                  stroke="var(--color-border-subtle)"
                  strokeDasharray="3 3"
                />
              );
            })}

            {/* Area fill */}
            <path
              d={`${pathD} L ${points[points.length - 1].x} ${
                CREATOR_CHART_HEIGHT - CREATOR_CHART_PADDING_Y
              } L ${points[0].x} ${
                CREATOR_CHART_HEIGHT - CREATOR_CHART_PADDING_Y
              } Z`}
              fill="url(#creatorChartGradient)"
            />

            {/* Line curve */}
            <path
              d={pathD}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Points */}
            {points.map((point, index) => (
              <g key={index} className="group">
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  className="fill-white stroke-primary stroke-2 group-hover:r-5 transition-all cursor-pointer"
                />
              </g>
            ))}
          </svg>

          {/* X-axis labels */}
          <Inline justify="between" gap="none" className="text-[11px] text-neutral-400 px-2 mt-2">
            {CREATOR_CHART_DATA.map((entry, index) => (
              <span key={index}>{entry.label}</span>
            ))}
          </Inline>
        </div>

        <Inline justify="between" gap="none" className="pt-2 border-t border-border-soft text-xs text-neutral-500">
          <span>Peak Sales: Apr 27 (₦340,000)</span>
          <span className="text-emerald-700 font-semibold">
            +24.8% vs last week
          </span>
        </Inline>
      </Stack>

      {/* Right: Recent Activity Log */}
      <Stack gap="md" className="lg:col-span-5 bg-surface p-6 rounded-2xl border border-border-card shadow-xs">
        <Inline justify="between" gap="none">
          <DaText variant="sectionTitleSm" tag="h3" className="text-text-primary">
            Recent Activity
          </DaText>
          <span className="text-xs text-neutral-400">Live feed</span>
        </Inline>

        <Stack gap="md" className="gap-3.5">
          {recentActivities.map((activity) => (
            <Inline key={activity.id} align="start" gap="md" className="gap-3 text-xs">
              <Inline justify="center" gap="none" className="w-7 h-7 rounded-lg bg-neutral-100 shrink-0 mt-0.5 text-neutral-600">
                {activity.type === "sale" ? (
                  <DaIcon
                    name="trending-up"
                    size={14}
                    className="text-emerald-700"
                  />
                ) : activity.type === "application" ? (
                  <DaIcon name="users" size={14} className="text-blue-700" />
                ) : (
                  <DaIcon
                    name="check-circle"
                    size={14}
                    className="text-amber-600"
                  />
                )}
              </Inline>
              <div className="flex-1 min-w-0">
                <Inline justify="between" gap="none">
                  <strong className="font-semibold text-neutral-800">
                    {activity.title}
                  </strong>
                  <span className="text-[10px] text-neutral-400">
                    {activity.timestamp}
                  </span>
                </Inline>
                <DaText variant="bodySmall" className="text-neutral-500 truncate mt-0.5">
                  {activity.detail}
                </DaText>
              </div>
            </Inline>
          ))}
        </Stack>
      </Stack>
    </Grid>
  );
}
