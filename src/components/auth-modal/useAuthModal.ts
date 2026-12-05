import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { AuthUser, UserRole } from "../../types";
import type { AuthMode, AuthStep } from "./authModal.types";

interface UseAuthModalOptions {
  isOpen: boolean;
  initialRole: UserRole;
  initialMode: AuthMode;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

const INITIAL_OTP = ["", "", "", "", "", ""];

export function useAuthModal({
  isOpen,
  initialRole,
  initialMode,
  onClose,
  onSuccess,
}: UseAuthModalOptions) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [countryCode, setCountryCode] = useState("+234");
  const [phoneNumber, setPhoneNumber] = useState("8031234567");
  const [fullName, setFullName] = useState("Tayo Marvel");
  const [email, setEmail] = useState("tayo@example.com");
  const [step, setStep] = useState<AuthStep>("details");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(INITIAL_OTP);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPhoneQr, setShowPhoneQr] = useState(false);
  const [countdown, setCountdown] = useState(45);
  const pendingTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setRole(initialRole);
    setMode(initialMode);
  }, [initialRole, initialMode, isOpen]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (step === "otp" && countdown > 0) {
      timer = setInterval(() => setCountdown((current) => current - 1), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, countdown]);

  useEffect(() => {
    const timers = pendingTimers.current;
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  const fullPhone = `${countryCode} ${phoneNumber}`;
  const cleanPhone = (countryCode + phoneNumber).replace(/[^0-9]/g, "");

  const sendNewOtp = () => {
    setIsSendingOtp(true);
    setOtpError(null);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpDigits(INITIAL_OTP);

    const timer = setTimeout(() => {
      setIsSendingOtp(false);
      setStep("otp");
      setCountdown(45);
    }, 600);
    pendingTimers.current.push(timer);
  };

  const handleDetailsSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!phoneNumber.trim()) {
      setOtpError("Please enter a valid mobile number");
      return;
    }
    sendNewOtp();
  };

  const handleOtpChange = (digits: string[]) => {
    setOtpDigits(digits);
    setOtpError(null);
  };

  const verifyOtpCode = (enteredCode: string) => {
    setIsVerifying(true);
    setOtpError(null);

    const timer = setTimeout(() => {
      setIsVerifying(false);
      // The mock backend accepts any 6-digit code. This modal is currently not
      // opened by the app shell; the standalone sign-in/sign-up pages are the
      // live auth entry points.
      if (/^\d{6}$/.test(enteredCode)) {
        const authenticatedUser: AuthUser = {
          id: `usr-${Date.now()}`,
          name:
            fullName ||
            (role === "creator" ? "Tayo Studios" : "Tayo Promotes"),
          phone: fullPhone,
          email: email || `${phoneNumber}@kove.network`,
          role,
          isVerified: true,
          avatar:
            role === "creator"
              ? "/images/photo-1534528741775-53994a69daeb-w150.jpg"
              : "/images/photo-1507003211169-0a1dd7228f2d-w150.jpg",
          token: `jwt_kove_${Date.now()}_verified`,
        };
        onSuccess(authenticatedUser);
        onClose();
      } else {
        setOtpError(
          "Invalid OTP code entered. Please check your phone or request a new code.",
        );
      }
    }, 600);
    pendingTimers.current.push(timer);
  };

  const autoFillCode = () => {
    if (!generatedOtp) return;
    setOtpDigits(generatedOtp.split(""));
    verifyOtpCode(generatedOtp);
  };

  const whatsappHref = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(
    `KOVE Auth Verification: Your one-time passcode is ${generatedOtp}. Valid for 5 minutes.`,
  )}`;
  const phoneQrValue = `KOVE Security\nTarget: ${fullPhone}\nPasscode: ${generatedOtp}\nExpires in 5 mins.`;

  return {
    mode,
    setMode,
    role,
    setRole,
    countryCode,
    setCountryCode,
    phoneNumber,
    setPhoneNumber,
    fullName,
    setFullName,
    email,
    setEmail,
    step,
    setStep,
    generatedOtp,
    otpDigits,
    otpError,
    isSendingOtp,
    isVerifying,
    showPhoneQr,
    setShowPhoneQr,
    countdown,
    fullPhone,
    whatsappHref,
    phoneQrValue,
    sendNewOtp,
    handleDetailsSubmit,
    handleOtpChange,
    verifyOtpCode,
    autoFillCode,
  };
}
