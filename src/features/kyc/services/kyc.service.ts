import { apiRequest, apiUpload } from "@/lib/axios";
import type { AuthRole } from "../../auth/types";
import type {
  KycDocument,
  KycDocumentType,
  KycDraft,
  KycStatusResponse,
} from "../types";

/**
 * KYC HTTP calls. Document uploads use multipart `FormData`.
 */

export const kycService = {
  getStatus(): Promise<KycStatusResponse> {
    return apiRequest<KycStatusResponse>({
      url: "/kyc/status",
      method: "GET",
    });
  },

  start(role: AuthRole): Promise<KycStatusResponse> {
    return apiRequest<KycStatusResponse>({
      url: "/kyc/start",
      method: "POST",
      data: { role },
    });
  },

  getDraft(): Promise<KycDraft | null> {
    return apiRequest<KycDraft | null>({
      url: "/kyc/draft",
      method: "GET",
    });
  },

  saveDraft(payload: KycDraft): Promise<KycDraft> {
    return apiRequest<KycDraft>({
      url: "/kyc/draft",
      method: "PUT",
      data: payload,
    });
  },

  submit(payload: KycDraft): Promise<KycStatusResponse> {
    return apiRequest<KycStatusResponse>({
      url: "/kyc/submit",
      method: "POST",
      data: payload,
    });
  },

  resubmit(payload: KycDraft): Promise<KycStatusResponse> {
    return apiRequest<KycStatusResponse>({
      url: "/kyc/resubmit",
      method: "POST",
      data: payload,
    });
  },

  uploadDocument(
    file: File,
    type: KycDocumentType = "id_document",
  ): Promise<KycDocument> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    return apiUpload<KycDocument>("/kyc/documents", formData);
  },
};
