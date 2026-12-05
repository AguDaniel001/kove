/**
 * AuthModal.tsx
 * ─────────────────────────────────────────────────────────────
 * Verifiable phone-OTP authentication dialog used by the navbar
 * and inline CTAs. Supports sign-in and register modes, creator /
 * affiliate role selection, WhatsApp / QR delivery, and a local
 * sandbox quick-fill.
 *
 * Composed entirely from the design system.
 * ─────────────────────────────────────────────────────────────
 */

import type React from "react";
import { Inline } from "@/layout";
import { DaIcon, DaModal, DaText } from "./ui";
import { AuthModalHeader } from "./auth-modal/AuthModalHeader";
import { AuthDetailsStep } from "./auth-modal/AuthDetailsStep";
import { AuthOtpStep } from "./auth-modal/AuthOtpStep";
import type { AuthModalProps } from "./auth-modal/authModal.types";
import { useAuthModal } from "./auth-modal/useAuthModal";

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialRole = "creator",
  initialMode = "signin",
}) => {
  const flow = useAuthModal({
    isOpen,
    initialRole,
    initialMode,
    onClose,
    onSuccess,
  });

  return (
    <DaModal
      open={isOpen}
      onClose={onClose}
      labelledBy="auth-modal-title"
      className="p-6 sm:p-7"
    >
      <AuthModalHeader
        step={flow.step}
        mode={flow.mode}
        fullPhone={flow.fullPhone}
      />

      {flow.step === "details" ? (
        <AuthDetailsStep flow={flow} />
      ) : (
        <AuthOtpStep flow={flow} />
      )}

      <Inline
        justify="center"
        align="center"
        gap="sm"
        className="mt-5 pt-3 border-t border-border-soft"
      >
        <DaIcon name="lock" size={12} className="text-primary" />
        <DaText size="3xs" color="muted">
          Encrypted Session · Phone Authentication Bound to Device
        </DaText>
      </Inline>
    </DaModal>
  );
};
