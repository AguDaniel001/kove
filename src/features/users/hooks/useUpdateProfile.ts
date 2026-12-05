import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { userService } from "../services/user.service";
import type { UpdateProfilePayload, UserProfile } from "../types";

/** Update the user's profile and sync both the auth and profile caches. */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation<UserProfile, unknown, UpdateProfilePayload>({
    mutationFn: (payload) => userService.updateProfile(payload),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.me(), user);
      queryClient.setQueryData(queryKeys.users.profile("me"), user);
      void queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      toast.success("Profile updated.");
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
