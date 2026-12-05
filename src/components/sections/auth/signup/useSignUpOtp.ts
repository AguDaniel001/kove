import { useEffect, useState } from "react";
import { useRequestOtp } from "../../../../features/auth/hooks/useRequestOtp";
import type { SignUpStep } from "./useSignUpFlow";

const INITIAL_OTP = ["", "", "", "", "", ""];

export function useSignUpOtp(
  step: SignUpStep,
  setStep: (step: SignUpStep) => void,
  fullPhone: string,
  cleanPhone: string,
) {
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(INITIAL_OTP);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPhoneQr, setShowPhoneQr] = useState(false);
  const [countdown, setCountdown] = useState(45);

  const requestOtp = useRequestOtp();
  const apiPhone = `+${cleanPhone}`;

  useEffect(() => {
    if (step !== 2 || countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((current) => current - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  const triggerSmsOtp = () => {
    setIsSendingOtp(true);
    setOtpError(null);

    // Generated client-side for the demo delivery panel; the backend owns the
    // real code. The mock API accepts any 6-digit code.
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDigits(INITIAL_OTP);

    requestOtp.mutate(
      { phone: apiPhone, purpose: "register" },
      {
        onSuccess: () => {
          setIsSendingOtp(false);
          setStep(2);
          setCountdown(45);
        },
        onError: () => {
          setIsSendingOtp(false);
          setOtpError("We couldn't send your code. Please try again.");
        },
      },
    );
  };

  const handleOtpChange = (digits: string[]) => {
    setOtpDigits(digits);
    setOtpError(null);
  };

  const verifyOtpCode = (enteredCode: string) => {
    setOtpError(null);
    if (!/^\d{6}$/.test(enteredCode)) {
      setOtpError("Enter the 6-digit code sent to your phone.");
      return;
    }
    // Final verification happens server-side when the account is registered.
    setIsVerifying(false);
    setStep(3);
  };

  const autoFillOtp = () => {
    if (!generatedOtp) return;
    setOtpDigits(generatedOtp.split(""));
    verifyOtpCode(generatedOtp);
  };

  return {
    generatedOtp,
    otpDigits,
    otpError,
    isSendingOtp,
    isVerifying,
    showPhoneQr,
    setShowPhoneQr,
    countdown,
    triggerSmsOtp,
    handleOtpChange,
    verifyOtpCode,
    autoFillOtp,
    whatsappHref: `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(
      `KOVE Security Verification: Your one-time passcode is ${generatedOtp}. Valid for 5 minutes. Do not share with anyone.`,
    )}`,
    phoneQrValue: `KOVE 2-Factor Authentication\nTarget: ${fullPhone}\nPasscode: ${generatedOtp}\nExpires in 5 mins.`,
    setOtpError,
  };
}
