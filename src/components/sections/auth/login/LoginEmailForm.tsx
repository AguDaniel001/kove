import type { FormEvent } from "react";
import { Stack } from "@/layout";
import { DaAlert, DaButton, DaInput } from "../../../ui";

interface LoginEmailFormProps {
  email: string;
  password: string;
  error: string | null;
  isVerifying: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

export function LoginEmailForm({
  email,
  password,
  error,
  isVerifying,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginEmailFormProps) {
  return (
    <Stack as="form" gap="md" onSubmit={onSubmit} className="text-xs">
      <DaInput
        label="Email Address"
        type="email"
        prefixIcon="mail"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        placeholder="tayo@kove.network"
      />

      <DaInput
        label="Password"
        type="password"
        prefixIcon="lock"
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
      />

      {error && <DaAlert variant="error">{error}</DaAlert>}

      <DaButton type="submit" size="lg" fullWidth loading={isVerifying}>
        {isVerifying ? "Authenticating..." : "Sign In"}
      </DaButton>
    </Stack>
  );
}
