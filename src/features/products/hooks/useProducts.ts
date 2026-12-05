import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import { toast } from "@/lib/toast";
import { productService } from "../services/product.service";
import { ticketService } from "../services/ticket.service";
import type {
  CreateProductPayload,
  CreateTicketTypePayload,
  ProductListParams,
  PublishProductPayload,
  UpdateProductPayload,
  UpdateTicketTypePayload,
} from "../types";

export function useProducts(params: ProductListParams = {}) {
  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => productService.list(params),
  });
}

export function useProduct(productId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.products.detail(productId ?? ""),
    queryFn: () => productService.get(productId as string),
    enabled: Boolean(productId),
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateProductPayload) =>
      productService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      toast.success("Product created.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useUpdateProduct(productId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateProductPayload) =>
      productService.update(productId, payload),
    onSuccess: (product) => {
      queryClient.setQueryData(queryKeys.products.detail(productId), product);
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      toast.success("Product updated.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (productId: string) => productService.remove(productId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      toast.success("Product deleted.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function usePublishProduct(productId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: PublishProductPayload) =>
      productService.publish(productId, payload),
    onSuccess: (product) => {
      queryClient.setQueryData(queryKeys.products.detail(productId), product);
      void queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      toast.success("Product updated.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useTicketTypes(productId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.tickets.list(productId ?? ""),
    queryFn: () => ticketService.list(productId as string),
    enabled: Boolean(productId),
  });
}

export function useCreateTicketType(productId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTicketTypePayload) =>
      ticketService.create(productId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.tickets.list(productId),
      });
      toast.success("Ticket added.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useUpdateTicketType(productId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables: {
      ticketId: string;
      payload: UpdateTicketTypePayload;
    }) => ticketService.update(productId, variables.ticketId, variables.payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.tickets.list(productId),
      });
      toast.success("Ticket updated.");
    },
    onError: (error) => toast.showApiError(error),
  });
}

export function useDeleteTicketType(productId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ticketId: string) =>
      ticketService.remove(productId, ticketId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.tickets.list(productId),
      });
      toast.success("Ticket removed.");
    },
    onError: (error) => toast.showApiError(error),
  });
}
