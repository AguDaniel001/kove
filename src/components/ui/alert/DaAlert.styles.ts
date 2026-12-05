import type { AlertVariant } from "./DaAlert.types";

export const alertVariantStyles: Record<
  AlertVariant,
  { box: string; icon: "alert-circle" | "check-circle" }
> = {
  error: { box: "bg-red-50 text-red-600", icon: "alert-circle" },
  success: { box: "bg-emerald-50 text-emerald-700", icon: "check-circle" },
  warning: { box: "bg-amber-50 text-amber-700", icon: "alert-circle" },
};
