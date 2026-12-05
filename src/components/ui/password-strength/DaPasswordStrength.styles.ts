import type { PasswordStrengthScore } from "../../../lib/validation/password";

export const passwordBarColors: Record<PasswordStrengthScore, string> = {
  0: "bg-neutral-200",
  1: "bg-red-400",
  2: "bg-amber-500",
  3: "bg-emerald-600",
};
