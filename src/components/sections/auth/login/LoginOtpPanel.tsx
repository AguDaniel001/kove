import { Flow, Inline } from "@/layout";
import { DaAlert, DaButton, DaIcon, DaOtpInput, DaText } from "../../../ui";

interface LoginOtpPanelProps {
  fullPhone: string;
  otpDigits: string[];
  otpError: string | null;
  isVerifying: boolean;
  countdown: number;
  onOtpChange: (digits: string[]) => void;
  onVerify: (code: string) => void;
  onBack: () => void;
  onResend: () => void;
}

export function LoginOtpPanel({
  fullPhone,
  otpDigits,
  otpError,
  isVerifying,
  countdown,
  onOtpChange,
  onVerify,
  onBack,
  onResend,
}: LoginOtpPanelProps) {
  return (
    <Flow size="md" className="text-xs animate-in fade-in">
      <Inline justify="between" align="center" gap="sm">
        <DaText size="xs" color="tertiary">
          Code sent to{" "}
          <strong className="font-semibold text-text-primary">{fullPhone}</strong>
        </DaText>
        <DaButton
          type="button"
          variant="link"
          size="none"
          className="text-[11px]"
          onClick={onBack}
        >
          Change
        </DaButton>
      </Inline>

      <DaOtpInput
        value={otpDigits}
        onChange={onOtpChange}
        onComplete={onVerify}
        autoFocus
        className="gap-2 sm:gap-2.5"
        inputClassName="w-10 h-13 sm:w-11 sm:h-13"
      />

      {otpError && (
        <DaAlert variant="error" className="animate-in fade-in">
          {otpError}
        </DaAlert>
      )}

      <DaButton
        type="button"
        size="lg"
        fullWidth
        loading={isVerifying}
        disabled={otpDigits.includes("")}
        onClick={() => onVerify(otpDigits.join(""))}
      >
        {isVerifying ? "Verifying..." : "Verify & Sign In"}
      </DaButton>

      <Inline justify="between" align="center" className="pt-1">
        {countdown > 0 ? (
          <DaText size="xs" color="tertiary">
            Resend code in{" "}
            <strong className="text-text-primary tabular-nums">
              {countdown}s
            </strong>
          </DaText>
        ) : (
          <DaButton
            type="button"
            variant="link"
            size="none"
            className="gap-1"
            onClick={onResend}
          >
            <DaIcon name="refresh" size={12} />
            <span>Resend code</span>
          </DaButton>
        )}
      </Inline>
    </Flow>
  );
}
