import { Stack } from "@/layout";
import {
  DaAlert,
  DaButton,
  DaCard,
  DaCheckbox,
  DaInput,
  DaPasswordStrength,
  DaPhoneField,
} from "../../../ui";
import { DaSectionHeader } from "../../../composite";
import { AUTH_COUNTRY_CODES } from "../auth.data";
import type { SignUpFlow } from "./useSignUpFlow";

interface SignUpAccountStepProps {
  flow: SignUpFlow;
}

export function SignUpAccountStep({ flow }: SignUpAccountStepProps) {
  return (
    <DaCard className="animate-in fade-in">
      <Stack gap="lg">
        <DaSectionHeader
          eyebrow="01. Unified Registration"
          title="Create your KOVE Account"
          description="Enter your details to create a secure base account before selecting your workspace."
        />

        <Stack
          as="form"
          gap="md"
          onSubmit={flow.handleStage1Submit}
          className="text-xs"
        >
          <DaInput
            label="Full Name"
            prefixIcon="user"
            value={flow.fullName}
            onChange={(event) => flow.setFullName(event.target.value)}
            placeholder="e.g. Tayo Marvel"
          />

          <DaInput
            label="Email Address"
            type="email"
            prefixIcon="mail"
            value={flow.email}
            onChange={(event) => flow.setEmail(event.target.value)}
            placeholder="tayo@example.com"
          />

          <DaPhoneField
            label="Mobile Phone Number (for SMS OTP)"
            countries={AUTH_COUNTRY_CODES}
            countryCode={flow.countryCode}
            onCountryCodeChange={flow.setCountryCode}
            value={flow.phoneNumber}
            onChange={flow.setPhoneNumber}
            placeholder="803 123 4567"
            helperText="A verifiable 6-digit SMS verification code will be dispatched to this number."
          />

          <Stack gap="sm">
            <DaInput
              label="Password"
              type="password"
              prefixIcon="lock"
              value={flow.password}
              onChange={(event) => flow.setPassword(event.target.value)}
              placeholder="Create a strong password"
            />

            {flow.password && (
              <DaPasswordStrength
                score={flow.strength.score}
                label={flow.strength.label}
              />
            )}
          </Stack>

          <div className="pt-1">
            <DaCheckbox
              checked={flow.agreeTerms}
              onChange={flow.setAgreeTerms}
              label="I agree to the KOVE Terms of Service, Privacy Policy, and Anti-Fraud Affiliate Protocols."
            />
          </div>

          {flow.otpError && (
            <DaAlert variant="error">{flow.otpError}</DaAlert>
          )}

          <DaButton
            type="submit"
            size="lg"
            fullWidth
            loading={flow.isSendingOtp}
            disabled={!flow.agreeTerms}
            suffixIcon="arrow-right"
          >
            {flow.isSendingOtp
              ? "Sending SMS Verification Code..."
              : "Continue to Phone Verification"}
          </DaButton>
        </Stack>
      </Stack>
    </DaCard>
  );
}
