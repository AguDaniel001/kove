/**
 * affiliate.data.ts
 * ─────────────────────────────────────────────────────────────
 * Static data and helpers for the affiliate dashboard sections.
 * ─────────────────────────────────────────────────────────────
 */

import type { AffiliatePayoutRecord } from "./affiliate.types";

/**
 * Graduated withdrawal tariff fee: ₦1 to ₦10 depending on the amount withdrawn.
 */
export const calculateWithdrawalFee = (amount: number): number => {
  if (amount <= 0) return 0;
  if (amount <= 5000) return 1;
  if (amount <= 15000) return 2;
  if (amount <= 35000) return 4;
  if (amount <= 70000) return 6;
  if (amount <= 100000) return 8;
  return 10;
};

export const INITIAL_AFFILIATE_PAYOUT_HISTORY: AffiliatePayoutRecord[] = [
  {
    id: "PAY-8921-NGN",
    date: "Apr 18, 2025",
    bank: "GTBank (•••• 7890)",
    gross: 12500,
    fee: 2,
    net: 12498,
    status: "Completed (NIP Instant)",
  },
  {
    id: "PAY-7410-NGN",
    date: "Apr 04, 2025",
    bank: "GTBank (•••• 7890)",
    gross: 32000,
    fee: 4,
    net: 31996,
    status: "Completed (NIP Instant)",
  },
];

export const AFFILIATE_EARNINGS_CHART = [
  { label: "Apr 21", value: 350 },
  { label: "Apr 22", value: 680 },
  { label: "Apr 23", value: 520 },
  { label: "Apr 24", value: 1100 },
  { label: "Apr 25", value: 920 },
  { label: "Apr 26", value: 1450 },
  { label: "Apr 27", value: 1850 },
];

export const AFFILIATE_TARIFF_TIERS = [
  { limit: "≤ ₦5,000", fee: "₦1 Fee" },
  { limit: "≤ ₦15,000", fee: "₦2 Fee" },
  { limit: "≤ ₦35,000", fee: "₦4 Fee" },
  { limit: "≤ ₦70,000", fee: "₦6 Fee" },
  { limit: "≤ ₦100,000", fee: "₦8 Fee" },
  { limit: "> ₦100,000", fee: "₦10 Max" },
];

export const AFFILIATE_PAYOUT_BANKS = [
  "Guaranty Trust Bank (GTBank)",
  "Zenith Bank",
  "Access Bank",
  "United Bank for Africa (UBA)",
  "First Bank of Nigeria",
  "Kuda Microfinance Bank",
  "OPAY Digital Services",
];

