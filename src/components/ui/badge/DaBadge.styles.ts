import type { BadgeVariant } from "./DaBadge.types";

export const badgeVariantStyles: Record<BadgeVariant, string> = {
  brand: "bg-primary-muted text-primary",
  neutral: "bg-neutral-100 text-text-secondary",
  count:
    "bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full normal-case tracking-normal",
};
