import { DaSectionHeader } from "../composite";
import type { AuthMode, AuthStep } from "./authModal.types";

interface AuthModalHeaderProps {
  step: AuthStep;
  mode: AuthMode;
  fullPhone: string;
}

export function AuthModalHeader({
  step,
  mode,
  fullPhone,
}: AuthModalHeaderProps) {
  const title =
    step === "details"
      ? mode === "signin"
        ? "Sign in to KOVE"
        : "Create KOVE Account"
      : "Verify Mobile Number";
  const description =
    step === "details"
      ? "Secure OTP authentication for creators and affiliates"
      : `Enter the 6-digit verification code sent to ${fullPhone}`;

  return (
    <DaSectionHeader
      icon={step === "details" ? "smartphone" : "shield-check"}
      title={title}
      description={description}
      align="center"
      size="md"
      titleId="auth-modal-title"
      className="pb-5 border-b border-border-soft"
    />
  );
}
