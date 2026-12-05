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

/** Demo-only sign-in shortcuts, backed by the mock accounts in `src/mocks/db.ts`. */
const DEMO_ACCOUNTS = [
  { role: "Creator", email: "creator@kove.test", password: "password" },
  { role: "Affiliate", email: "affiliate@kove.test", password: "password" },
] as const;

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
        placeholder="creator@kove.test"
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

      <div className="rounded-xl border border-dashed border-border-card bg-notice/60 p-3">
        <p className="text-[11px] font-semibold text-text-muted">
          Demo accounts — tap to fill
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <DaButton
              key={account.email}
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                onEmailChange(account.email);
                onPasswordChange(account.password);
              }}
            >
              {account.role}
            </DaButton>
          ))}
        </div>
        <p className="mt-2 font-mono text-[10px] leading-relaxed text-text-tertiary">
          {DEMO_ACCOUNTS.map((account) => (
            <span key={account.email} className="block">
              {account.role}: {account.email} / {account.password}
            </span>
          ))}
        </p>
      </div>
    </Stack>
  );
}
