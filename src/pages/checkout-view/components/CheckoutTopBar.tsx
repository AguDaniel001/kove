import { Lock } from "lucide-react";
import { Container, Inline } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

export function CheckoutTopBar({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="border-b border-border-soft bg-white sticky top-16 z-30 px-4 sm:px-6 py-3">
      <Container className="max-w-4xl">
        <Inline justify="between" gap="md" className="gap-3">
          <DaButton
            variant="ghost"
            size="none"
            prefixIcon="arrow-left"
            onClick={onCancel}
            className="shrink-0 gap-1.5 text-xs font-medium text-neutral-600"
          >
            Cancel and return
          </DaButton>

          <Inline gap="sm" className="shrink-0 text-xs text-neutral-500">
            <Lock className="w-3.5 h-3.5 text-primary" />
            <DaText variant="metaSm" tag="span" className="hidden sm:inline">
              256-bit Encrypted Checkout
            </DaText>
            <DaText variant="metaSm" tag="span" className="sm:hidden">
              Secure
            </DaText>
          </Inline>
        </Inline>
      </Container>
    </div>
  );
}
