/**
 * Payout domain types. Payout accounts are intentionally decoupled from KYC —
 * identity verification and bank-account setup are independent workflows.
 */

export type PayoutAccountStatus =
  | "unverified"
  | "pending"
  | "verified"
  | "rejected";

export interface PayoutAccount {
  id: string;
  bankName: string;
  bankCode?: string;
  accountNumber: string;
  accountName: string;
  status: PayoutAccountStatus;
  isDefault: boolean;
  createdAt: string;
}

export interface CreatePayoutAccountPayload {
  bankName: string;
  bankCode?: string;
  accountNumber: string;
  accountName: string;
}

export type PayoutStatus = "queued" | "processing" | "paid" | "failed";

export interface PayoutRecord {
  id: string;
  amount: number;
  fee: number;
  netAmount: number;
  status: PayoutStatus;
  requestedAt: string;
  payoutAccountId?: string;
}

export interface PayoutBalance {
  available: number;
  pending: number;
  currency: string;
}

export interface WithdrawalRequestPayload {
  amount: number;
  payoutAccountId: string;
}

export interface WithdrawalResponse {
  payout: PayoutRecord;
  balance: PayoutBalance;
}
