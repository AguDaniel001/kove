import { apiRequest } from "@/lib/axios";
import type {
  InitializeCheckoutPayload,
  InitializeCheckoutResponse,
  Purchase,
  VerifyPaymentPayload,
} from "../types";

const BASE = "/checkout";

export const checkoutService = {
  initialize(
    payload: InitializeCheckoutPayload,
  ): Promise<InitializeCheckoutResponse> {
    return apiRequest<InitializeCheckoutResponse>({
      url: `${BASE}/initialize`,
      method: "POST",
      data: payload,
    });
  },

  verify(payload: VerifyPaymentPayload): Promise<Purchase> {
    return apiRequest<Purchase>({
      url: `${BASE}/verify`,
      method: "POST",
      data: payload,
    });
  },
};
