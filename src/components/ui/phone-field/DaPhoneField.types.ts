import type { InputSize } from "../input/DaInput.types";

export interface PhoneCountry {
  country: string;
  code: string;
  flag: string;
}

export interface DaPhoneFieldProps {
  /** Visible label rendered above the row. */
  label?: string;
  /** Dialling codes offered by the prefix select. */
  countries: PhoneCountry[];
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  /** National number without the dialling prefix. */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  /** Field density — matches DaInput sizes. Default: "md". */
  size?: InputSize;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}
