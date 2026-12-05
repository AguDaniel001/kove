import { apiRequest } from "@/lib/axios";
import type {
  CreatePayoutAccountPayload,
  PayoutAccount,
  PayoutBalance,
  PayoutRecord,
  WithdrawalRequestPayload,
  WithdrawalResponse,
} from "../types";

/**
 * Payout HTTP calls: bank accounts, history, balance, withdrawals.
 */

const BASE = "/payouts";

export const payoutService = {
  listAccounts(): Promise<PayoutAccount[]> {
    return apiRequest<PayoutAccount[]>({
      url: `${BASE}/accounts`,
      method: "GET",
    });
  },

  createAccount(
    payload: CreatePayoutAccountPayload,
  ): Promise<PayoutAccount> {
    return apiRequest<PayoutAccount>({
      url: `${BASE}/accounts`,
      method: "POST",
      data: payload,
    });
  },

  verifyAccount(accountId: string): Promise<PayoutAccount> {
    return apiRequest<PayoutAccount>({
      url: `${BASE}/accounts/${encodeURIComponent(accountId)}/verify`,
      method: "POST",
    });
  },

  deleteAccount(accountId: string): Promise<void> {
    return apiRequest<void>({
      url: `${BASE}/accounts/${encodeURIComponent(accountId)}`,
      method: "DELETE",
    });
  },

  setDefaultAccount(accountId: string): Promise<PayoutAccount> {
    return apiRequest<PayoutAccount>({
      url: `${BASE}/accounts/${encodeURIComponent(accountId)}/default`,
      method: "POST",
    });
  },

  getHistory(): Promise<PayoutRecord[]> {
    return apiRequest<PayoutRecord[]>({
      url: `${BASE}/history`,
      method: "GET",
    });
  },

  getBalance(): Promise<PayoutBalance> {
    return apiRequest<PayoutBalance>({
      url: `${BASE}/balance`,
      method: "GET",
    });
  },

  requestWithdrawal(
    payload: WithdrawalRequestPayload,
  ): Promise<WithdrawalResponse> {
    return apiRequest<WithdrawalResponse>({
      url: `${BASE}/withdrawals`,
      method: "POST",
      data: payload,
    });
  },
};
