import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { payoutService } from "../services/payout.service";
import type {
  CreatePayoutAccountPayload,
  PayoutAccount,
  PayoutBalance,
  PayoutRecord,
  WithdrawalRequestPayload,
  WithdrawalResponse,
} from "../types";

interface QueryOptions {
  enabled?: boolean;
}

export function usePayoutAccounts(options: QueryOptions = {}) {
  return useQuery<PayoutAccount[]>({
    queryKey: queryKeys.payouts.accounts(),
    queryFn: () => payoutService.listAccounts(),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function usePayoutHistory(options: QueryOptions = {}) {
  return useQuery<PayoutRecord[]>({
    queryKey: queryKeys.payouts.history(),
    queryFn: () => payoutService.getHistory(),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function usePayoutBalance(options: QueryOptions = {}) {
  return useQuery<PayoutBalance>({
    queryKey: queryKeys.payouts.balance(),
    queryFn: () => payoutService.getBalance(),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useCreatePayoutAccount() {
  const queryClient = useQueryClient();

  return useMutation<
    PayoutAccount,
    unknown,
    CreatePayoutAccountPayload
  >({
    mutationFn: (payload) => payoutService.createAccount(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.payouts.accounts(),
      });
      toast.success("Payout account added.");
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

export function useVerifyPayoutAccount() {
  const queryClient = useQueryClient();

  return useMutation<PayoutAccount, unknown, string>({
    mutationFn: (accountId) => payoutService.verifyAccount(accountId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.payouts.accounts(),
      });
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

export function useRequestWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<
    WithdrawalResponse,
    unknown,
    WithdrawalRequestPayload
  >({
    mutationFn: (payload) => payoutService.requestWithdrawal(payload),
    onSuccess: (result) => {
      queryClient.setQueryData(queryKeys.payouts.balance(), result.balance);
      void queryClient.invalidateQueries({
        queryKey: queryKeys.payouts.history(),
      });
      toast.success("Withdrawal requested.");
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
