import type { DaSelectOption, PhoneCountry } from "../../components/ui";

export const DEMO_SECTIONS = [
  { id: "typography", label: "Typography" },
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "selection", label: "Selection" },
  { id: "identity", label: "Identity" },
  { id: "surfaces", label: "Surfaces" },
  { id: "feedback", label: "Feedback" },
] as const;

export const PHONE_COUNTRIES: PhoneCountry[] = [
  { country: "Nigeria", code: "+234", flag: "🇳🇬" },
  { country: "Ghana", code: "+233", flag: "🇬🇭" },
  { country: "Kenya", code: "+254", flag: "🇰🇪" },
  { country: "South Africa", code: "+27", flag: "🇿🇦" },
  { country: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { country: "United States", code: "+1", flag: "🇺🇸" },
];

export const CATEGORY_OPTIONS: DaSelectOption[] = [
  { value: "courses", label: "Online Courses" },
  { value: "music", label: "Music & Audio" },
  { value: "ebooks", label: "eBooks" },
  { value: "templates", label: "Templates" },
  { value: "software", label: "Software" },
];

export const FREE_PLAN_FEATURES = [
  "Video: 30 min max",
  "50 auto affiliates",
  "Standard analytics",
];

export const PRO_PLAN_FEATURES = [
  "Unlimited video length",
  "Unlimited affiliates",
  "Priority payouts",
];

export const DEMO_ICONS = [
  "sparkles",
  "shopping-bag",
  "users",
  "wallet",
  "trending-up",
  "shield-check",
  "play",
  "download",
  "qr-code",
  "bell",
  "star",
  "settings",
] as const;
