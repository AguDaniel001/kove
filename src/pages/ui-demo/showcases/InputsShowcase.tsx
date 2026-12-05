import { useState } from "react";
import {
  DaInput,
  DaOtpInput,
  DaPasswordStrength,
  DaPhoneField,
  DaSelect,
  DaText,
} from "../../../components/ui";
import { getPasswordStrength } from "@/lib/validation/password";
import { Grid, Stack } from "@/layout";
import { CATEGORY_OPTIONS, PHONE_COUNTRIES } from "../uiDemo.data";
import { UiDemoBlock, UiDemoSection } from "../UiDemoSection";

export function InputsShowcase() {
  const [category, setCategory] = useState("courses");
  const [countryCode, setCountryCode] = useState("+234");
  const [phone, setPhone] = useState("803 123 4567");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("Kove2026");
  const strength = getPasswordStrength(password);

  return (
    <UiDemoSection
      id="inputs"
      title="Inputs"
      description="Text fields, custom selects, phone entry, OTP and password feedback all share the same field shell and status system."
    >
      <Grid columns="auto-fit" minChildWidth="18rem" gap="md">
        <UiDemoBlock label="Text field">
          <Stack gap="md">
            <DaInput
              label="Full name"
              placeholder="e.g. Tayo Adeyemi"
              prefixIcon="user"
              helperText="Shown on your public profile."
            />
            <DaInput
              label="Email address"
              type="email"
              defaultValue="tayo@kove.africa"
              prefixIcon="mail"
              success="Email verified"
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Status & password">
          <Stack gap="md">
            <DaInput
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              prefixIcon="lock"
            />
            <DaPasswordStrength
              score={strength.score}
              label={strength.label}
            />
            <DaInput
              label="Account number"
              variant="plain"
              type="number"
              defaultValue="0123456789"
              prefixIcon="building"
              error="Account number could not be resolved"
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Select & phone">
          <Stack gap="md">
            <DaSelect
              label="Product category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              options={CATEGORY_OPTIONS}
              prefixIcon="layers"
            />
            <DaPhoneField
              label="Mobile phone number"
              countries={PHONE_COUNTRIES}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              value={phone}
              onChange={setPhone}
              placeholder="803 123 4567"
              helperText="A 6-digit SMS code will be sent to this number."
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="One-time passcode">
          <Stack gap="md">
            <DaOtpInput value={otp} onChange={setOtp} length={6} />
            <DaText variant="caption" tag="p">
              Paste a full code to fill every box at once.
            </DaText>
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Disabled & read-only">
          <Stack gap="md">
            <DaInput
              label="Workspace ID"
              defaultValue="kove_creator_8421"
              readOnly
              prefixIcon="lock"
            />
            <DaInput
              label="Invite code"
              defaultValue="Disabled"
              disabled
              prefixIcon="link"
            />
          </Stack>
        </UiDemoBlock>

        <UiDemoBlock label="Variants & sizes">
          <Stack gap="md">
            <DaInput placeholder="filled / md" variant="filled" />
            <DaInput placeholder="plain / md" variant="plain" />
            <DaInput placeholder="ghost / sm" variant="ghost" size="sm" />
          </Stack>
        </UiDemoBlock>
      </Grid>
    </UiDemoSection>
  );
}
