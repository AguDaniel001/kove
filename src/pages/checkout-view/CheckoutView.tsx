import React, { useState } from "react";
import type { Product, ViewMode } from "../../types";
import { Container, Grid, Stack } from "@/layout";
import {
  useInitializeCheckout,
  useVerifyPayment,
} from "../../features/checkout";
import { CheckoutTopBar } from "./components/CheckoutTopBar";
import { CheckoutSteps } from "./components/CheckoutSteps";
import { CustomerDetailsStep } from "./components/CustomerDetailsStep";
import { PaymentStep } from "./components/PaymentStep";
import { OrderSummary } from "./components/OrderSummary";
import { ConfirmationStep } from "./components/ConfirmationStep";

interface CheckoutViewProps {
  product: Product;
  onNavigate: (view: ViewMode) => void;
  onCompletePurchase: (product: Product, buyerEmail: string) => void;
  affiliateHandle?: string;
}

type PaymentMethod = "paystack" | "card" | "bank_transfer";

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  product,
  onNavigate,
  onCompletePurchase,
  affiliateHandle = "@TayoPromotes",
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@gmail.com");
  const [phone, setPhone] = useState("+234 803 123 4567");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("paystack");
  const [cardNumber, setCardNumber] = useState("5399 4120 8892 4110");
  const [cardExpiry, setCardExpiry] = useState("08/28");
  const [cardCvv, setCardCvv] = useState("321");
  const [isProcessing, setIsProcessing] = useState(false);
  const initializeCheckout = useInitializeCheckout();
  const verifyPayment = useVerifyPayment();

  const totalAmount = product.price;
  const affiliateCommission = Math.round(
    (product.price * product.commissionRate) / 100,
  );

  const handlePay = () => {
    setIsProcessing(true);
    initializeCheckout.mutate(
      {
        productId: product.id,
        fullName,
        email,
        phone,
        paymentMethod,
        affiliateCode: affiliateHandle,
      },
      {
        onSuccess: ({ reference }) => {
          verifyPayment.mutate(
            { reference },
            {
              onSuccess: () => {
                setIsProcessing(false);
                setStep(3);
                onCompletePurchase(product, email);
              },
              onError: () => setIsProcessing(false),
            },
          );
        },
        onError: () => setIsProcessing(false),
      },
    );
  };

  return (
    <div className="flex-1 bg-canvas min-h-screen text-text-primary">
      <CheckoutTopBar onCancel={() => onNavigate("product-detail")} />

      <Container className="max-w-4xl px-4 sm:px-6 py-10">
        <Stack gap="xl">
          <CheckoutSteps step={step} />

          {step < 3 ? (
            <Grid
              gap="2xl"
              className="grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <Stack
                gap="lg"
                className="lg:col-span-7 bg-white p-6 rounded-2xl border border-border-card shadow-xs"
              >
                {step === 1 && (
                  <CustomerDetailsStep
                    fullName={fullName}
                    email={email}
                    phone={phone}
                    onFullNameChange={setFullName}
                    onEmailChange={setEmail}
                    onPhoneChange={setPhone}
                    onContinue={() => setStep(2)}
                  />
                )}

                {step === 2 && (
                  <PaymentStep
                    paymentMethod={paymentMethod}
                    cardNumber={cardNumber}
                    cardExpiry={cardExpiry}
                    cardCvv={cardCvv}
                    totalAmount={totalAmount}
                    isProcessing={isProcessing}
                    onPaymentMethodChange={setPaymentMethod}
                    onCardNumberChange={setCardNumber}
                    onCardExpiryChange={setCardExpiry}
                    onCardCvvChange={setCardCvv}
                    onBack={() => setStep(1)}
                    onPay={handlePay}
                  />
                )}
              </Stack>

              <OrderSummary
                product={product}
                affiliateHandle={affiliateHandle}
                affiliateCommission={affiliateCommission}
                totalAmount={totalAmount}
              />
            </Grid>
          ) : (
            <ConfirmationStep
              product={product}
              fullName={fullName}
              email={email}
              affiliateHandle={affiliateHandle}
              affiliateCommission={affiliateCommission}
              totalAmount={totalAmount}
              onNavigate={onNavigate}
            />
          )}
        </Stack>
      </Container>
    </div>
  );
};
