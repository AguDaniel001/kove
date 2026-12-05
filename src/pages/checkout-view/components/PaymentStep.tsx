import { Building, CreditCard } from "lucide-react";
import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

type PaymentMethod = "paystack" | "card" | "bank_transfer";

interface PaymentStepProps {
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  totalAmount: number;
  isProcessing: boolean;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onCardNumberChange: (value: string) => void;
  onCardExpiryChange: (value: string) => void;
  onCardCvvChange: (value: string) => void;
  onBack: () => void;
  onPay: () => void;
}

export function PaymentStep({
  paymentMethod,
  cardNumber,
  cardExpiry,
  cardCvv,
  totalAmount,
  isProcessing,
  onPaymentMethodChange,
  onCardNumberChange,
  onCardExpiryChange,
  onCardCvvChange,
  onBack,
  onPay,
}: PaymentStepProps) {
  const methodClass = (method: PaymentMethod) =>
    `flex flex-col items-start justify-start whitespace-normal p-3 rounded-xl border text-left transition-colors ${
      paymentMethod === method
        ? "border-primary bg-primary-muted/60"
        : "border-border hover:bg-neutral-50"
    }`;

  return (
    <>
      <div>
        <DaText variant="itemTitleLg" tag="h2" className="text-lg font-bold">
          Select Payment Method
        </DaText>
        <DaText variant="bodyMuted" className="mt-0.5">
          Choose your preferred Nigerian or International gateway.
        </DaText>
      </div>

      <Grid gap="md" className="gap-3 grid-cols-3">
        <DaButton
          type="button"
          variant="ghost"
          size="none"
          onClick={() => onPaymentMethodChange("paystack")}
          className={methodClass("paystack")}
        >
          <DaText
            variant="metaSm"
            tag="span"
            color="success"
            className="block font-bold uppercase tracking-wider"
          >
            Recommended
          </DaText>
          <DaText
            variant="itemTitle"
            tag="strong"
            className="mt-0.5 block text-xs text-neutral-900"
          >
            Paystack
          </DaText>
          <DaText variant="metaSm" tag="span">
            Cards, Transfer, USSD
          </DaText>
        </DaButton>

        <DaButton
          type="button"
          variant="ghost"
          size="none"
          onClick={() => onPaymentMethodChange("card")}
          className={methodClass("card")}
        >
          <CreditCard className="mb-1 h-4 w-4 text-neutral-600" />
          <DaText
            variant="itemTitle"
            tag="strong"
            className="block text-xs text-neutral-900"
          >
            Direct Card
          </DaText>
          <DaText variant="metaSm" tag="span">
            Visa / Mastercard / Verve
          </DaText>
        </DaButton>

        <DaButton
          type="button"
          variant="ghost"
          size="none"
          onClick={() => onPaymentMethodChange("bank_transfer")}
          className={methodClass("bank_transfer")}
        >
          <Building className="mb-1 h-4 w-4 text-neutral-600" />
          <DaText
            variant="itemTitle"
            tag="strong"
            className="block text-xs text-neutral-900"
          >
            Bank Transfer
          </DaText>
          <DaText variant="metaSm" tag="span">
            Virtual account
          </DaText>
        </DaButton>
      </Grid>

      <Stack gap="md" className="gap-3 text-xs pt-2">
        <div>
          <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
            Card Number
          </DaText>
          <div className="relative">
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => onCardNumberChange(e.target.value)}
              className="w-full p-2.5 bg-field border border-border rounded-lg text-xs font-mono"
            />
            <DaText
              variant="metaSm"
              tag="span"
              color="success"
              className="absolute right-3 top-2.5 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold"
            >
              TEST CARD READY
            </DaText>
          </div>
        </div>

        <Grid gap="md" className="gap-3 grid-cols-2">
          <div>
            <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
              Expiry Date
            </DaText>
            <input
              type="text"
              value={cardExpiry}
              onChange={(e) => onCardExpiryChange(e.target.value)}
              className="w-full p-2.5 bg-field border border-border rounded-lg text-xs font-mono"
            />
          </div>
          <div>
            <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
              CVV
            </DaText>
            <input
              type="password"
              value={cardCvv}
              onChange={(e) => onCardCvvChange(e.target.value)}
              className="w-full p-2.5 bg-field border border-border rounded-lg text-xs font-mono"
            />
          </div>
        </Grid>
      </Stack>

      <Inline gap="md" className="gap-3 pt-2">
        <DaButton
          variant="secondary"
          size="md"
          onClick={onBack}
          className="px-4 py-3 text-xs font-semibold text-neutral-700"
        >
          Back
        </DaButton>
        <DaButton
          onClick={onPay}
          disabled={isProcessing}
          size="lg"
          className="flex-1 py-3 text-xs shadow-xs"
        >
          {isProcessing
            ? "Verifying with Paystack..."
            : `Pay ₦${totalAmount.toLocaleString()}`}
        </DaButton>
      </Inline>
    </>
  );
}
