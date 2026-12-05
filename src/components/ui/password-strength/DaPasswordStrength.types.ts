import type { PasswordStrengthScore } from "../../../lib/validation/password";

export interface DaPasswordStrengthProps {
  score: PasswordStrengthScore;
  label: string;
  className?: string;
}
