import type { CardVariant } from "./DaCard.types";

export const cardVariantStyles: Record<CardVariant, string> = {
  surface:
    "bg-surface rounded-2xl border border-border-card p-6 sm:p-8 shadow-xs",
  muted: "bg-neutral-50 rounded-xl border border-neutral-200/70 p-3.5",
  qr: "bg-surface rounded-xl border border-neutral-200 p-4",
  inset: "bg-neutral-100 rounded-lg p-2.5",
};
