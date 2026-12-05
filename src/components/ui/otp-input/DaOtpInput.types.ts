export interface DaOtpInputProps {
  /** Controlled six-digit value. */
  value: string[];
  onChange: (digits: string[]) => void;
  /** Fires when every box is filled (typed or pasted). */
  onComplete?: (code: string) => void;
  length?: number;
  autoFocus?: boolean;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
}
