import { Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface CustomerDetailsStepProps {
  fullName: string;
  email: string;
  phone: string;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onContinue: () => void;
}

export function CustomerDetailsStep({
  fullName,
  email,
  phone,
  onFullNameChange,
  onEmailChange,
  onPhoneChange,
  onContinue,
}: CustomerDetailsStepProps) {
  return (
    <>
      <div>
        <DaText variant="itemTitleLg" tag="h2" className="text-lg font-bold">
          Shipping & Access Details
        </DaText>
        <DaText variant="bodyMuted" className="mt-0.5">
          Enter your details to receive instant digital access to your purchase.
        </DaText>
      </div>

      <Stack gap="md" className="text-xs">
        <div>
          <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
            Full Name
          </DaText>
          <input
            type="text"
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
            placeholder="John Doe"
            className="w-full p-2.5 bg-field border border-border rounded-lg text-xs focus:bg-white focus:outline-none focus:border-border-strong"
          />
        </div>

        <div>
          <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
            Email Address
          </DaText>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="you@example.com"
            className="w-full p-2.5 bg-field border border-border rounded-lg text-xs focus:bg-white focus:outline-none focus:border-border-strong"
          />
          <DaText variant="metaSm" tag="span" className="mt-1 block">
            Your download link and encrypted access token will be delivered
            here.
          </DaText>
        </div>

        <div>
          <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
            Phone Number (Optional)
          </DaText>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="+234 803 123 4567"
            className="w-full p-2.5 bg-field border border-border rounded-lg text-xs focus:bg-white focus:outline-none focus:border-border-strong"
          />
        </div>
      </Stack>

      <DaButton
        onClick={onContinue}
        size="lg"
        suffixIcon="arrow-right"
        className="w-full py-3 text-xs shadow-xs"
      >
        Continue to Payment
      </DaButton>
    </>
  );
}
