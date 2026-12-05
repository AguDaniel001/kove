import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { checkoutService } from "../services/checkout.service";
import { libraryService } from "../services/library.service";
import type {
  InitializeCheckoutPayload,
  LibraryListParams,
  VerifyPaymentPayload,
} from "../types";
import type { QueryToggle } from "../../../types/api.types";

export function useInitializeCheckout() {
  return useMutation({
    mutationFn: (payload: InitializeCheckoutPayload) =>
      checkoutService.initialize(payload),
    onError: (error) => toast.showApiError(error),
  });
}

export function useVerifyPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: VerifyPaymentPayload) =>
      checkoutService.verify(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.library.all });
      toast.success("Payment confirmed.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useLibrary(
  params: LibraryListParams = {},
  options: QueryToggle = {},
) {
  return useQuery({
    queryKey: [...queryKeys.library.list(), params] as const,
    queryFn: () => libraryService.list(params),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useLibraryItem(itemId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.library.item(itemId ?? ""),
    queryFn: () => libraryService.get(itemId as string),
    enabled: Boolean(itemId),
  });
}
