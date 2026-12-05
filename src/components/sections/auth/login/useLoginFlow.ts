import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { AuthUser } from "../../../../types";
import { toUiAuthUser } from "../../../../app/adapters";
import { useLogin } from "../../../../features/auth/hooks/useLogin";
import { useRequestOtp } from "../../../../features/auth/hooks/useRequestOtp";
import { useVerifyOtp } from "../../../../features/auth/hooks/useVerifyOtp";

export type LoginMethod = "phone_otp" | "email_password";
export type LoginStep = "input" | "verify";

interface UseLoginFlowOptions {
  onLoginSuccess: (user: AuthUser) => void;
}

const INITIAL_OTP = ["", "", "", "", "", ""];

export function useLoginFlow({ onLoginSuccess }: UseLoginFlowOptions) {
  const [authMethod, setAuthMethod] =
    useState<LoginMethod>("email_password");
  const [countryCode, setCountryCode] = useState("+234");
  const [phoneNumber, setPhoneNumber] = useState("8031234567");
  const [email, setEmail] = useState("tayo@kove.network");
  const [password, setPassword] = useState("password123");

  const [step, setStep] = useState<LoginStep>("input");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(INITIAL_OTP);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(45);

  const login = useLogin();
  const requestOtp = useRequestOtp();
  const verifyLoginOtp = useVerifyOtp();

  const fullPhone = `${countryCode} ${phoneNumber}`;
  const apiPhone = `+${(countryCode + phoneNumber).replace(/[^0-9]/g, "")}`;

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;

    if (step === "verify" && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((current) => current - 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, countdown]);

  const sendOtp = () => {
    setIsSendingOtp(true);
    setOtpError(null);

    // Demo-only code for the delivery panel; the backend issues the real one.
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDigits(INITIAL_OTP);

    requestOtp.mutate(
      { phone: apiPhone, purpose: "login" },
      {
        onSuccess: () => {
          setIsSendingOtp(false);
          setStep("verify");
          setCountdown(45);
        },
        onError: () => {
          setIsSendingOtp(false);
          setOtpError("We couldn't send your code. Please try again.");
        },
      },
    );
  };

  const handlePhoneSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!phoneNumber.trim()) {
      setOtpError("Please enter a valid mobile number.");
      return;
    }

    sendOtp();
  };

  const handleEmailSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setOtpError("Please enter both email and password.");
      return;
    }

    setIsVerifying(true);
    login.mutate(
      { email: email.trim(), password },
      {
        onSuccess: (session) => {
          setIsVerifying(false);
          onLoginSuccess(
            toUiAuthUser(session.user, session.accessToken),
          );
        },
        onError: () => {
          setIsVerifying(false);
          setOtpError("Invalid email or password.");
        },
      },
    );
  };

  const handleOtpChange = (digits: string[]) => {
    setOtpDigits(digits);
    setOtpError(null);
  };

  const verifyOtp = (code: string) => {
    setIsVerifying(true);
    setOtpError(null);

    verifyLoginOtp.mutate(
      { phone: apiPhone, code, purpose: "login" },
      {
        onSuccess: (session) => {
          setIsVerifying(false);
          onLoginSuccess(
            toUiAuthUser(session.user, session.accessToken),
          );
        },
        onError: () => {
          setIsVerifying(false);
          setOtpError(
            "Invalid verification code. Please check your mobile device or request a new code.",
          );
        },
      },
    );
  };

  return {
    authMethod,
    setAuthMethod,
    countryCode,
    setCountryCode,
    phoneNumber,
    setPhoneNumber,
    email,
    setEmail,
    password,
    setPassword,
    step,
    setStep,
    generatedOtp,
    otpDigits,
    otpError,
    isSendingOtp,
    isVerifying,
    countdown,
    fullPhone,
    sendOtp,
    handlePhoneSubmit,
    handleEmailSubmit,
    handleOtpChange,
    verifyOtp,
  };
}

export type LoginFlow = ReturnType<typeof useLoginFlow>;
