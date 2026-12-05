import { useState } from "react";
import type { FormEvent } from "react";
import { getPasswordStrength } from "../../../../lib/validation/password";
import type { AuthUser, UserRole } from "../../../../types";
import { toUiAuthUser } from "../../../../app/adapters";
import { useRegister } from "../../../../features/auth/hooks/useRegister";
import { useVerifyOtp } from "../../../../features/auth/hooks/useVerifyOtp";
import { useSignUpOtp } from "./useSignUpOtp";

export type SignUpStep = 1 | 2 | 3;

interface UseSignUpFlowOptions {
  onSignUpSuccess: (user: AuthUser) => void;
}

export function useSignUpFlow({ onSignUpSuccess }: UseSignUpFlowOptions) {
  const [step, setStep] = useState<SignUpStep>(1);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+234");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [selectedRole, setSelectedRole] = useState<UserRole>("creator");

  const register = useRegister();
  const verifyRegistrationOtp = useVerifyOtp();

  const strength = getPasswordStrength(password);
  const fullPhone = `${countryCode} ${phoneNumber}`;
  const cleanPhone = (countryCode + phoneNumber).replace(/[^0-9]/g, "");
  const otp = useSignUpOtp(step, setStep, fullPhone, cleanPhone);

  const handleStage1Submit = (event: FormEvent) => {
    event.preventDefault();

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phoneNumber.trim() ||
      !password
    ) {
      otp.setOtpError("Please fill in all registration fields.");
      return;
    }

    if (password.length < 6) {
      otp.setOtpError("Password must be at least 6 characters.");
      return;
    }

    otp.triggerSmsOtp();
  };

  const handleRoleContinue = () => {
    finishRegistration();
  };

  const finishRegistration = () => {
    if (register.isPending || verifyRegistrationOtp.isPending) return;

    const apiPhone = `+${cleanPhone}`;
    const enteredCode = otp.otpDigits.join("") || "123456";

    register.mutate(
      {
        name: fullName.trim(),
        email: email.trim(),
        phone: apiPhone,
        password,
        role: selectedRole,
      },
      {
        onSuccess: (result) => {
          if (result.session) {
            onSignUpSuccess(
              toUiAuthUser(result.session.user, result.session.accessToken),
            );
            return;
          }

          verifyRegistrationOtp.mutate(
            { phone: apiPhone, code: enteredCode, purpose: "register" },
            {
              onSuccess: (session) => {
                onSignUpSuccess(
                  toUiAuthUser(session.user, session.accessToken),
                );
              },
              onError: () => {
                otp.setOtpError(
                  "We couldn't verify your phone. Please request a new code.",
                );
              },
            },
          );
        },
        onError: () => {
          otp.setOtpError(
            "We couldn't create your account. Check your details and try again.",
          );
        },
      },
    );
  };

  return {
    step,
    setStep,
    fullName,
    setFullName,
    email,
    setEmail,
    countryCode,
    setCountryCode,
    phoneNumber,
    setPhoneNumber,
    password,
    setPassword,
    agreeTerms,
    setAgreeTerms,
    selectedRole,
    setSelectedRole,
    ...otp,
    strength,
    fullPhone,
    handleStage1Submit,
    handleRoleContinue,
    finishRegistration,
  };
}

export type SignUpFlow = ReturnType<typeof useSignUpFlow>;
