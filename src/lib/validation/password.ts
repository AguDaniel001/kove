export type PasswordStrengthScore = 0 | 1 | 2 | 3;

export interface PasswordStrength {
  score: PasswordStrengthScore;
  label: "Empty" | "Too short" | "Medium" | "Strong";
}

/**
 * Shared password scoring used by any account form.
 */
export const getPasswordStrength = (password: string): PasswordStrength => {
  if (!password) return { score: 0, label: "Empty" };
  if (password.length < 6) return { score: 1, label: "Too short" };
  if (password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password)) {
    return { score: 3, label: "Strong" };
  }
  return { score: 2, label: "Medium" };
};
