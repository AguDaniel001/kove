import type { FormEvent } from "react";
import { Stack } from "@/layout";
import { DaAlert, DaButton, DaPhoneField } from "../../../ui";
import type { CountryCode } from "../auth.data";

interface LoginPhoneFormProps {
  countries: CountryCode[];
  countryCode: string;
  phoneNumber: string;
  error: string | null;
  isSendingOtp: boolean;
  onCountryCodeChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

export function LoginPhoneForm({
  countries,
  countryCode,
  phoneNumber,
  error,
  isSendingOtp,
  onCountryCodeChange,
  onPhoneChange,
  onSubmit,
}: LoginPhoneFormProps) {
  return (
    <Stack as="form" gap="md" onSubmit={onSubmit} className="text-xs">
      <DaPhoneField
        label="Mobile Phone Number"
        countries={countries}
        countryCode={countryCode}
        onCountryCodeChange={onCountryCodeChange}
        value={phoneNumber}
        onChange={onPhoneChange}
        placeholder="803 123 4567"
      />

      {error && <DaAlert variant="error">{error}</DaAlert>}

      <DaButton
        type="submit"
        size="lg"
        fullWidth
        loading={isSendingOtp}
        suffixIcon="arrow-right"
      >
        {isSendingOtp ? "Sending SMS Code..." : "Send Login Code"}
      </DaButton>
    </Stack>
  );
}
