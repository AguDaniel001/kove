import { apiRequest } from "@/lib/axios";
import type {
  CreateTicketTypePayload,
  TicketType,
  UpdateTicketTypePayload,
} from "../types";

/**
 * Ticket-type HTTP calls. Tickets are nested under a product.
 */

export const ticketService = {
  list(productId: string): Promise<TicketType[]> {
    return apiRequest<TicketType[]>({
      url: `/products/${encodeURIComponent(productId)}/tickets`,
      method: "GET",
    });
  },

  create(
    productId: string,
    payload: CreateTicketTypePayload,
  ): Promise<TicketType> {
    return apiRequest<TicketType>({
      url: `/products/${encodeURIComponent(productId)}/tickets`,
      method: "POST",
      data: payload,
    });
  },

  update(
    productId: string,
    ticketId: string,
    payload: UpdateTicketTypePayload,
  ): Promise<TicketType> {
    return apiRequest<TicketType>({
      url: `/products/${encodeURIComponent(productId)}/tickets/${encodeURIComponent(ticketId)}`,
      method: "PATCH",
      data: payload,
    });
  },

  remove(productId: string, ticketId: string): Promise<void> {
    return apiRequest<void>({
      url: `/products/${encodeURIComponent(productId)}/tickets/${encodeURIComponent(ticketId)}`,
      method: "DELETE",
    });
  },
};
