/**
 * LoginPage.tsx
 * ─────────────────────────────────────────────────────────────
 * KOVE sign-in: email + password or phone + SMS OTP.
 * ─────────────────────────────────────────────────────────────
 */

import { Stack } from "@/layout";
import type { AuthUser } from "../../types";
import { DaCard, DaSegmentedControl } from "../../components/ui";
import { DaSectionHeader } from "../../components/composite";
import { DaAuthLayout } from "../../components/layout";
import { AUTH_COUNTRY_CODES } from "../../components/sections/auth/auth.data";
import {
  useLoginFlow,
  type LoginMethod,
} from "../../components/sections/auth/login/useLoginFlow";
import { LoginEmailForm } from "../../components/sections/auth/login/LoginEmailForm";
import { LoginPhoneForm } from "../../components/sections/auth/login/LoginPhoneForm";
import { LoginOtpPanel } from "../../components/sections/auth/login/LoginOtpPanel";

interface LoginPageProps {
  onLoginSuccess: (user: AuthUser) => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const flow = useLoginFlow({ onLoginSuccess });

  return (
    <DaAuthLayout contentClassName="max-w-md py-12 flex flex-col justify-center">
      <DaCard>
        <Stack gap="lg">
          <DaSectionHeader
            align="center"
            icon="shield-check"
            title="Welcome Back"
            description="Sign in to your KOVE creator or affiliate dashboard."
          />

          {flow.step === "input" ? (
            <>
              <DaSegmentedControl<LoginMethod>
                ariaLabel="Sign-in method"
                value={flow.authMethod}
                onChange={flow.setAuthMethod}
                options={[
                  { value: "email_password", label: "Email & Password" },
                  { value: "phone_otp", label: "Phone & SMS OTP" },
                ]}
              />

              {flow.authMethod === "phone_otp" ? (
                <LoginPhoneForm
                  countries={AUTH_COUNTRY_CODES}
                  countryCode={flow.countryCode}
                  phoneNumber={flow.phoneNumber}
                  error={flow.otpError}
                  isSendingOtp={flow.isSendingOtp}
                  onCountryCodeChange={flow.setCountryCode}
                  onPhoneChange={flow.setPhoneNumber}
                  onSubmit={flow.handlePhoneSubmit}
                />
              ) : (
                <LoginEmailForm
                  email={flow.email}
                  password={flow.password}
                  error={flow.otpError}
                  isVerifying={flow.isVerifying}
                  onEmailChange={flow.setEmail}
                  onPasswordChange={flow.setPassword}
                  onSubmit={flow.handleEmailSubmit}
                />
              )}
            </>
          ) : (
            <LoginOtpPanel
              fullPhone={flow.fullPhone}
              otpDigits={flow.otpDigits}
              otpError={flow.otpError}
              isVerifying={flow.isVerifying}
              countdown={flow.countdown}
              onOtpChange={flow.handleOtpChange}
              onVerify={flow.verifyOtp}
              onBack={() => flow.setStep("input")}
              onResend={flow.sendOtp}
            />
          )}
        </Stack>
      </DaCard>
    </DaAuthLayout>
  );
}

export default LoginPage;
