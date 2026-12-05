import { Grid, Stack } from "@/layout";
import {
  DaAlert,
  DaButton,
  DaInput,
  DaPhoneField,
  DaRadioCard,
  DaSegmentedControl,
  DaText,
} from "../ui";
import { COUNTRY_CODES } from "./authModal.types";
import type { useAuthModal } from "./useAuthModal";

interface AuthDetailsStepProps {
  flow: ReturnType<typeof useAuthModal>;
}

export function AuthDetailsStep({ flow }: AuthDetailsStepProps) {
  return (
    <Stack
      as="form"
      onSubmit={flow.handleDetailsSubmit}
      gap="md"
      className="pt-4 text-xs"
    >
      <DaSegmentedControl<"signin" | "register">
        ariaLabel="Authentication mode"
        value={flow.mode}
        onChange={flow.setMode}
        options={[
          { value: "signin", label: "Sign In" },
          { value: "register", label: "Register" },
        ]}
      />

      <div role="radiogroup" aria-label="Account Role">
        <DaText
          tag="span"
          size="xs"
          weight="semibold"
          color="secondary"
          className="block mb-1.5"
        >
          Account Role
        </DaText>
        <Grid className="grid-cols-2" gap="sm">
          <DaRadioCard
            selected={flow.role === "creator"}
            onSelect={() => flow.setRole("creator")}
            icon="layers"
            title="Creator"
            subtitle="Sell & manage products"
          />
          <DaRadioCard
            selected={flow.role === "affiliate"}
            onSelect={() => flow.setRole("affiliate")}
            icon="share"
            title="Affiliate"
            subtitle="Promote & earn 15-25%"
          />
        </Grid>
      </div>

      {flow.mode === "register" && (
        <>
          <DaInput
            label="Full Name"
            size="sm"
            prefixIcon="user"
            value={flow.fullName}
            onChange={(event) => flow.setFullName(event.target.value)}
            placeholder="e.g. Tayo Marvel"
          />
          <DaInput
            label="Email Address"
            size="sm"
            type="email"
            prefixIcon="mail"
            value={flow.email}
            onChange={(event) => flow.setEmail(event.target.value)}
            placeholder="tayo@example.com"
          />
        </>
      )}

      <DaPhoneField
        label="Phone Number (SMS OTP)"
        size="sm"
        countries={COUNTRY_CODES}
        countryCode={flow.countryCode}
        onCountryCodeChange={flow.setCountryCode}
        value={flow.phoneNumber}
        onChange={flow.setPhoneNumber}
        placeholder="803 123 4567"
        helperText="A 6-digit cryptographic verification code will be dispatched to this number."
      />

      {flow.otpError && (
        <DaAlert variant="error" size="sm">
          {flow.otpError}
        </DaAlert>
      )}

      <DaButton
        type="submit"
        size="md"
        fullWidth
        loading={flow.isSendingOtp}
        suffixIcon="arrow-right"
      >
        {flow.isSendingOtp
          ? "Generating & Dispatching OTP..."
          : "Send Verification Code"}
      </DaButton>
    </Stack>
  );
}
