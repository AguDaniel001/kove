import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import type { AuthRole } from "../../auth/types";
import { kycService } from "../services/kyc.service";
import type {
  KycDocument,
  KycDocumentType,
  KycDraft,
  KycStatusResponse,
} from "../types";

interface UseKYCStatusOptions {
  enabled?: boolean;
}

/** Fetch the current KYC status (`["kyc", "status"]`). */
export function useKYCStatus(options: UseKYCStatusOptions = {}) {
  const { enabled = true } = options;

  return useQuery<KycStatusResponse>({
    queryKey: queryKeys.kyc.status(),
    queryFn: () => kycService.getStatus(),
    enabled,
    retry: false,
  });
}

/** Fetch the saved KYC draft, if any (`["kyc", "draft"]`). */
export function useKYCDraft(options: UseKYCStatusOptions = {}) {
  const { enabled = true } = options;

  return useQuery<KycDraft | null>({
    queryKey: queryKeys.kyc.draft(),
    queryFn: () => kycService.getDraft(),
    enabled,
    retry: false,
  });
}

/** Begin a KYC application for the given role. */
export function useStartKYC() {
  const queryClient = useQueryClient();

  return useMutation<KycStatusResponse, unknown, AuthRole>({
    mutationFn: (role) => kycService.start(role),
    onSuccess: (status) => {
      queryClient.setQueryData(queryKeys.kyc.status(), status);
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

/** Save an in-progress KYC draft to the backend. */
export function useSaveKYCDraft() {
  const queryClient = useQueryClient();

  return useMutation<KycDraft, unknown, KycDraft>({
    mutationFn: (payload) => kycService.saveDraft(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.kyc.all });
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

/** Submit a KYC application for review. */
export function useSubmitKYC() {
  const queryClient = useQueryClient();

  return useMutation<KycStatusResponse, unknown, KycDraft>({
    mutationFn: (payload) => kycService.submit(payload),
    onSuccess: (status) => {
      queryClient.setQueryData(queryKeys.kyc.status(), status);
      void queryClient.invalidateQueries({ queryKey: queryKeys.kyc.all });
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

/** Resubmit KYC after a rejection or requires-action state. */
export function useResubmitKYC() {
  const queryClient = useQueryClient();

  return useMutation<KycStatusResponse, unknown, KycDraft>({
    mutationFn: (payload) => kycService.resubmit(payload),
    onSuccess: (status) => {
      queryClient.setQueryData(queryKeys.kyc.status(), status);
      void queryClient.invalidateQueries({ queryKey: queryKeys.kyc.all });
    },
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}

interface UploadKYCDocumentVariables {
  file: File;
  type?: KycDocumentType;
}

/** Upload a KYC document as multipart `FormData`. */
export function useUploadKYCDocument() {
  return useMutation<KycDocument, unknown, UploadKYCDocumentVariables>({
    mutationFn: ({ file, type }) => kycService.uploadDocument(file, type),
    onError: (error) => {
      toast.showApiError(error);
    },
  });
}
