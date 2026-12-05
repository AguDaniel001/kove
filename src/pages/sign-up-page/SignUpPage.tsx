/**
 * SignUpPage.tsx
 * ─────────────────────────────────────────────────────────────
 * Multi-stage KOVE registration:
 *
 *   1. Account        → name, email, phone, password
 *   2. OTP            → SMS / WhatsApp / QR delivery + 6-digit code
 *   3. Role           → creator or affiliate
 *
 * Registration does not collect KYC. Identity verification and
 * payout setup are deferred to separate, resumable workflows.
 * ─────────────────────────────────────────────────────────────
 */

import type { AuthUser } from "../../types";
import { DaStepper } from "../../components/ui";
import { DaAuthLayout } from "../../components/layout";
import {
  SIGNUP_STEP_LABELS,
  SIGNUP_STEP_PROGRESS,
} from "../../components/sections/auth/auth.data";
import { useSignUpFlow } from "../../components/sections/auth/signup/useSignUpFlow";
import { SignUpAccountStep } from "../../components/sections/auth/signup/SignUpAccountStep";
import { SignUpOtpStep } from "../../components/sections/auth/signup/SignUpOtpStep";
import { SignUpRoleStep } from "../../components/sections/auth/signup/SignUpRoleStep";

interface SignUpPageProps {
  onSignUpSuccess: (user: AuthUser) => void;
}

export function SignUpPage({ onSignUpSuccess }: SignUpPageProps) {
  const flow = useSignUpFlow({ onSignUpSuccess });

  return (
    <DaAuthLayout>
      <DaStepper
        steps={SIGNUP_STEP_LABELS}
        current={flow.step}
        progress={SIGNUP_STEP_PROGRESS[flow.step]}
        className="mb-8"
      />

      {flow.step === 1 && <SignUpAccountStep flow={flow} />}
      {flow.step === 2 && <SignUpOtpStep flow={flow} />}
      {flow.step === 3 && <SignUpRoleStep flow={flow} />}
    </DaAuthLayout>
  );
}

export default SignUpPage;
