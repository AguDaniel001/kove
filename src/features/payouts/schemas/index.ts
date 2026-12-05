import { z } from "zod";

/**
 * Payout schemas. Kept separate from KYC schemas on purpose.
 */

export const payoutAccountSchema = z.object({
  bankName: z
    .string()
    .trim()
    .min(2, "Select or enter your bank.")
    .max(120, "Bank name is too long."),
  bankCode: z.string().trim().max(10, "Bank code is too long."),
  accountNumber: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Account number must be 10 digits."),
  accountName: z
    .string()
    .trim()
    .min(2, "Enter the account name.")
    .max(120, "Account name is too long."),
});

export const withdrawalSchema = z.object({
  amount: z.coerce
    .number()
    .positive("Enter an amount greater than zero."),
  payoutAccountId: z.string().min(1, "Select a payout account."),
});

export type PayoutAccountFormValues = z.infer<typeof payoutAccountSchema>;
export type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;
