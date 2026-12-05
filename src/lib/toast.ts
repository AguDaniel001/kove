import { useSyncExternalStore } from "react";
import { normalizeApiError } from "./api/errors";

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

type Listener = () => void;

let toasts: ToastItem[] = [];
const listeners = new Set<Listener>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();
let nextId = 1;

function emit(): void {
  listeners.forEach((listener) => listener());
}

function dismiss(id: number): void {
  const timer = timers.get(id);
  if (timer) {
    clearTimeout(timer);
    timers.delete(id);
  }
  toasts = toasts.filter((item) => item.id !== id);
  emit();
}

function push(
  message: string,
  variant: ToastVariant,
  durationMs: number,
): number {
  const id = nextId++;
  toasts = [...toasts, { id, message, variant }];
  emit();
  if (durationMs > 0) {
    timers.set(
      id,
      setTimeout(() => dismiss(id), durationMs),
    );
  }
  return id;
}

/**
 * Framework-agnostic toast API. Use `toast.showApiError(error)` from mutation
 * `onError` handlers to surface normalized API errors consistently.
 */
export const toast = {
  success: (message: string, durationMs = 3200) =>
    push(message, "success", durationMs),
  error: (message: string, durationMs = 4800) =>
    push(message, "error", durationMs),
  info: (message: string, durationMs = 4000) =>
    push(message, "info", durationMs),
  dismiss,
  showApiError: (error: unknown) => toast.error(normalizeApiError(error).message),
};

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ToastItem[] {
  return toasts;
}

/** React binding used by the toast viewport. */
export function useToasts(): ToastItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
