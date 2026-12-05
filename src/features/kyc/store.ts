import { useSyncExternalStore } from "react";
import type { AuthRole } from "../auth/types";
import type { KycDraft, KycStatus } from "./types";

/**
 * In-memory KYC store for the prototype UI.
 *
 * This lets the reminder banner and modal work before a backend / MSW layer is
 * available. It deliberately never touches localStorage — BVN and document
 * data must not be persisted on the client. Swap the actions for the
 * `features/kyc/hooks` mutations once the API is live.
 */

interface KycLocalState {
  status: KycStatus;
  role: AuthRole | null;
  draft: KycDraft | null;
  documentFile: File | null;
  submittedAt: string | null;
  rejectionReason: string | null;
  isOpen: boolean;
}

const initialState: KycLocalState = {
  status: "not_started",
  role: null,
  draft: null,
  documentFile: null,
  submittedAt: null,
  rejectionReason: null,
  isOpen: false,
};

let state: KycLocalState = initialState;
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function setState(patch: Partial<KycLocalState>): void {
  state = { ...state, ...patch };
  emit();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): KycLocalState {
  return state;
}

export function useKycStore(): KycLocalState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export const kycStore = {
  open(role: AuthRole): void {
    if (state.role !== null && state.role !== role) {
      state = { ...initialState, role, isOpen: true };
      emit();
      return;
    }
    setState({ isOpen: true, role });
  },

  close(): void {
    setState({ isOpen: false });
  },

  saveDraft(draft: KycDraft, documentFile: File | null): void {
    setState({
      draft,
      documentFile,
      role: draft.role,
      status: state.status === "not_started" ? "draft" : state.status,
    });
  },

  submit(draft: KycDraft, documentFile: File | null): void {
    setState({
      draft,
      documentFile,
      role: draft.role,
      status: "pending",
      isOpen: false,
      submittedAt: new Date().toISOString(),
      rejectionReason: null,
    });
  },

  reject(reason: string): void {
    setState({ status: "rejected", rejectionReason: reason, isOpen: false });
  },

  approve(): void {
    setState({ status: "approved", rejectionReason: null, isOpen: false });
  },

  reset(): void {
    state = { ...initialState };
    emit();
  },
};
