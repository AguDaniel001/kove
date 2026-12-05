import type { Product, ViewMode } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface ConfirmationStepProps {
  product: Product;
  fullName: string;
  email: string;
  affiliateHandle: string;
  affiliateCommission: number;
  totalAmount: number;
  onNavigate: (view: ViewMode) => void;
}

export function ConfirmationStep({
  product,
  fullName,
  email,
  affiliateHandle,
  affiliateCommission,
  totalAmount,
  onNavigate,
}: ConfirmationStepProps) {
  return (
    <Stack
      gap="lg"
      className="bg-white rounded-2xl border border-border-card p-8 max-w-xl mx-auto text-center shadow-xs animate-in fade-in zoom-in-95 duration-200"
    >
      <Inline
        justify="center"
        className="w-16 h-16 rounded-full bg-primary-muted text-primary mx-auto text-2xl font-bold"
      >
        ✓
      </Inline>

      <div>
        <DaText
          variant="overline"
          tag="span"
          className="rounded bg-primary-muted px-2 py-0.5 text-[11px]"
        >
          Order #KOVE-9428 Completed
        </DaText>
        <DaText variant="sectionTitle" tag="h2" className="mt-2 text-2xl">
          Payment Successful
        </DaText>
        <DaText
          variant="body"
          color="secondary"
          className="mx-auto mt-1 max-w-md"
        >
          Thank you, {fullName}! <strong>{product.title}</strong> has been bound
          to your account and added to your Buyer Library.
        </DaText>
      </div>

      <Stack
        gap="sm"
        className="p-4 bg-canvas-soft rounded-xl border border-border-soft text-left text-xs"
      >
        <Inline justify="between" className="text-neutral-500">
          <DaText variant="bodyMuted" tag="span">
            Receipt sent to:
          </DaText>
          <DaText variant="emphasis" tag="strong">
            {email}
          </DaText>
        </Inline>
        <Inline justify="between" className="text-neutral-500">
          <DaText variant="bodyMuted" tag="span">
            Total Paid:
          </DaText>
          <DaText variant="emphasis" tag="strong" className="tabular-nums">
            ₦{totalAmount.toLocaleString()}
          </DaText>
        </Inline>
        <Inline justify="between" className="text-neutral-500">
          <DaText variant="bodyMuted" tag="span">
            Affiliate Credited:
          </DaText>
          <DaText variant="emphasis" tag="strong" color="brand">
            {affiliateHandle} (+₦{affiliateCommission.toLocaleString()})
          </DaText>
        </Inline>
      </Stack>

      <Stack gap="md" className="gap-3 sm:flex-row items-center pt-2">
        <DaButton
          onClick={() => onNavigate("library")}
          size="lg"
          prefixIcon="book-open"
          className="w-full py-3 text-xs shadow-xs"
        >
          Go to My Library
        </DaButton>

        <DaButton
          variant="secondary"
          size="lg"
          onClick={() => onNavigate("marketplace")}
          className="w-full py-3 text-xs font-semibold text-neutral-700"
        >
          Continue Browsing
        </DaButton>
      </Stack>
    </Stack>
  );
}
