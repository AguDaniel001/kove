import { Inline, Stack } from "@/layout";
import { DaButton, DaIcon, DaText } from "../../../ui";
import type { AffiliatePayoutReceipt } from "../affiliate.types";

export function PayoutReceiptView({ receipt, onClose }: { receipt: AffiliatePayoutReceipt; onClose: () => void }) {
  return (
    <Stack gap="md" className="text-center py-4">
      <Inline justify="center" gap="none" className="w-14 h-14 rounded-full bg-primary-muted text-primary mx-auto shadow-xs">
        <DaIcon name="check-circle" size={32} />
      </Inline>
      <div>
        <DaText variant="headlineMd" tag="h3" id="affiliate-payout-title" className="text-text-primary">
          Payout Disbursed Successfully!
        </DaText>
        <DaText variant="bodySmall" className="text-text-tertiary mt-0.5">
          Ref Code: <strong className="font-mono text-text-primary">{receipt.ref}</strong>
        </DaText>
      </div>
      <Stack gap="sm" className="bg-notice p-4 rounded-2xl border border-border text-left">
        <DaText variant="metaSm" className="text-text-muted">Amount received</DaText>
        <DaText variant="statValue" className="text-emerald-700">
          ₦{receipt.net.toLocaleString()}
        </DaText>
        <DaText variant="bodySmall" className="text-text-secondary pt-2 border-t border-border">
          {receipt.bank} · •••• {receipt.account.slice(-4)}
        </DaText>
      </Stack>
      <DaButton fullWidth onClick={onClose} className="rounded-xl py-2.5 font-bold">Done</DaButton>
    </Stack>
  );
}
