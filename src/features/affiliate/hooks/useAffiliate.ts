import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { affiliateService } from "../services/affiliate.service";
import { campaignService } from "../services/campaign.service";
import type {
  ApplicationListParams,
  ApplyToCampaignPayload,
  CampaignListParams,
  RespondToInvitationPayload,
  UpdateAffiliateProfilePayload,
} from "../types";
import type { QueryToggle } from "../../../types/api.types";

export function useAffiliateProfile(options: QueryToggle = {}) {
  return useQuery({
    queryKey: queryKeys.affiliate.profile(),
    queryFn: () => affiliateService.getProfile(),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useUpdateAffiliateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateAffiliateProfilePayload) =>
      affiliateService.updateProfile(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.affiliate.profile(), profile);
      toast.success("Profile updated.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useAvailableCampaigns(
  params: CampaignListParams = {},
  options: QueryToggle = {},
) {
  return useQuery({
    queryKey: queryKeys.campaigns.available(params),
    queryFn: () => campaignService.available(params),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useCampaign(campaignId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.campaigns.detail(campaignId ?? ""),
    queryFn: () => campaignService.get(campaignId as string),
    enabled: Boolean(campaignId),
  });
}

export function useAffiliateApplications(
  params: ApplicationListParams = {},
  options: QueryToggle = {},
) {
  return useQuery({
    queryKey: queryKeys.affiliate.applications(params),
    queryFn: () => affiliateService.listApplications(params),
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useApplyToCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ApplyToCampaignPayload) =>
      affiliateService.applyToCampaign(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.affiliate.all,
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.campaigns.all,
      });
      toast.success("Application submitted.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useAffiliateInvitations() {
  return useQuery({
    queryKey: queryKeys.affiliate.invitations(),
    queryFn: () => affiliateService.listInvitations(),
  });
}

export function useRespondToInvitation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables: {
      invitationId: string;
      payload: RespondToInvitationPayload;
    }) =>
      affiliateService.respondToInvitation(
        variables.invitationId,
        variables.payload,
      ),
    onSuccess: (_invitation, variables) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.affiliate.invitations(),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.affiliate.applications(),
      });
      toast.success(
        variables.payload.action === "accept"
          ? "Invitation accepted."
          : "Invitation declined.",
      );
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useCommissions() {
  return useQuery({
    queryKey: queryKeys.affiliate.commissions(),
    queryFn: () => affiliateService.listCommissions(),
  });
}
