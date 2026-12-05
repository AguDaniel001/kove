import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { userService } from "../services/user.service";
import type { UserPreferences } from "../types";

/** Update user preferences (currently theme). */
export function useUpdatePreferences() {
  const queryClient = useQueryClient();

  return useMutation<UserPreferences, unknown, Partial<UserPreferences>>({
    mutationFn: (payload) => userService.updatePreferences(payload),
    onSuccess: (preferences) => {
      queryClient.setQueryData(
        queryKeys.users.preferences("me"),
        preferences,
      );
      toast.success("Preferences updated.");
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
