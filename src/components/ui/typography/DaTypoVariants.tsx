/**
 * DaTypoVariants.tsx
 * ─────────────────────────────────────────────────────────────
 * Master index for all typography variants consumed by DaText.
 *
 * Naming convention
 * ─────────────────
 * {family}{Scale} — e.g. headlineLg, bodyMd, caption
 *
 * Kove product variants (hero, section, card, meta, value, price)
 * live alongside the shared system variants so page code never
 * needs raw <p>, <h3>, <h4> tags or one-off text colour classes.
 * ─────────────────────────────────────────────────────────────
 */

import type {
  Tag,
  TextColor,
  TextFont,
  TextLeading,
  TextSize,
  TextTracking,
  TextWeight,
} from "./DaTypography";

export type TypoVariantDef = {
  tag: Tag;
  size: TextSize;
  weight: TextWeight;
  leading: TextLeading;
  color: TextColor;
  font: TextFont;
  tracking?: TextTracking;
  uppercase?: boolean;
  italic?: boolean;
  className?: string;
};

import { CORE_TYPO_VARIANTS } from "./variants/core";
import { HEADINGS_TYPO_VARIANTS } from "./variants/headings";
import { BODY_TYPO_VARIANTS } from "./variants/body";
import { METRICS_TYPO_VARIANTS } from "./variants/metrics";
import { SPECIAL_TYPO_VARIANTS } from "./variants/special";

export const DaTypoVariants = {
  ...CORE_TYPO_VARIANTS,
  ...HEADINGS_TYPO_VARIANTS,
  ...BODY_TYPO_VARIANTS,
  ...METRICS_TYPO_VARIANTS,
  ...SPECIAL_TYPO_VARIANTS
} as const satisfies Record<string, TypoVariantDef>;

export type TypoVariant = keyof typeof DaTypoVariants;
