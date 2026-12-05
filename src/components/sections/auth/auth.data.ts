export interface CountryCode {
  country: string;
  code: string;
  flag: string;
}

export const AUTH_COUNTRY_CODES: CountryCode[] = [
  { country: "Nigeria", code: "+234", flag: "🇳🇬" },
  { country: "Ghana", code: "+233", flag: "🇬🇭" },
  { country: "Kenya", code: "+254", flag: "🇰🇪" },
  { country: "South Africa", code: "+27", flag: "🇿🇦" },
  { country: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { country: "United States", code: "+1", flag: "🇺🇸" },
  { country: "Canada", code: "+1", flag: "🇨🇦" },
];

export const SIGNUP_STEP_LABELS = ["Account", "OTP", "Role"];

export const SIGNUP_STEP_PROGRESS: Record<number, number> = {
  1: 10,
  2: 55,
  3: 100,
};
