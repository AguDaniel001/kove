import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { creatorPlanService } from "../services/creator-plan.service";
import type { UpdateCreatorPlanPayload } from "../types";
import type { QueryToggle } from "../../../types/api.types";

export function useCreatorPlan(options: QueryToggle = {}) {
  return useQuery({
    queryKey: queryKeys.creator.plan(),
    queryFn: () => creatorPlanService.get(),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useUpdateCreatorPlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateCreatorPlanPayload) =>
      creatorPlanService.update(payload),
    onSuccess: (plan) => {
      queryClient.setQueryData(queryKeys.creator.plan(), plan);
      toast.success("Plan updated.");
    },
    onError: (error) => toast.showApiError(error),
  });
}
