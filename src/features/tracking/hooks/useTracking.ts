import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { trackingService } from "../services/tracking.service";
import type {
  CreateReferralLinkPayload,
  ReferralStatsPeriod,
} from "../types";

export function useReferralLinks() {
  return useQuery({
    queryKey: queryKeys.links.list(),
    queryFn: () => trackingService.list(),
  });
}

export function useCreateReferralLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateReferralLinkPayload) =>
      trackingService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.links.all });
      toast.success("Tracking link created.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useDeleteReferralLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (linkId: string) => trackingService.remove(linkId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.links.all });
      toast.success("Tracking link removed.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useReferralLinkStats(
  linkId: string | undefined,
  period: ReferralStatsPeriod = "30d",
) {
  return useQuery({
    queryKey: [...queryKeys.links.stats(linkId ?? ""), period] as const,
    queryFn: () => trackingService.stats(linkId as string, period),
    enabled: Boolean(linkId),
  });
}
