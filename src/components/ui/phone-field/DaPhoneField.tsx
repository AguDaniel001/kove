/**
 * DaPhoneField.tsx
 * ─────────────────────────────────────────────────────────────
 * Dialling-code select + national number input, sharing one
 * label and helper row.
 *
 * Usage
 * ─────
 *   <DaPhoneField
 *     label="Mobile Phone Number"
 *     countries={COUNTRY_CODES}
 *     countryCode={countryCode}
 *     onCountryCodeChange={setCountryCode}
 *     value={phoneNumber}
 *     onChange={setPhoneNumber}
 *     helperText="A 6-digit SMS code will be sent to this number."
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import {
  phoneFieldRowStyles,
  phoneNumberInputStyles,
  phoneNumberStyles,
  phonePrefixStyles,
  phonePrefixTriggerStyles,
} from "./DaPhoneField.styles";
import type { DaPhoneFieldProps } from "./DaPhoneField.types";
import { DaInputLabel } from "../input/DaInputLabel";
import { DaInput } from "../input/DaInput";
import { DaSelect } from "../input/DaSelect";
import DaText from "../typography/DaText";

export function DaPhoneField({
  label,
  countries,
  countryCode,
  onCountryCodeChange,
  value,
  onChange,
  placeholder,
  helperText,
  size = "md",
  required,
  disabled,
  className,
}: DaPhoneFieldProps) {
  const phoneId = React.useId();

  const options = countries.map((country) => ({
    value: country.code,
    label: `${country.flag} ${country.code}`,
  }));

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <DaInputLabel
          inputId={phoneId}
          label={label}
          required={required}
          labelAlign="left"
        />
      )}

      <div className={phoneFieldRowStyles}>
        <DaSelect
          aria-label="Country dialling code"
          options={options}
          value={countryCode}
          onChange={(e) => onCountryCodeChange(e.target.value)}
          disabled={disabled}
          size={size}
          containerClassName={phonePrefixStyles}
          inputClassName={phonePrefixTriggerStyles}
        />

        <DaInput
          id={phoneId}
          type="tel"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          prefixIcon="phone"
          disabled={disabled}
          required={required}
          size={size}
          containerClassName={phoneNumberStyles}
          inputClassName={phoneNumberInputStyles}
        />
      </div>

      {helperText && (
        <DaText variant="caption" tag="span" className="block">
          {helperText}
        </DaText>
      )}
    </div>
  );
}

export type { DaPhoneFieldProps, PhoneCountry } from "./DaPhoneField.types";
