import type {
  PayoutAccount,
  PayoutRecord,
} from "../../../features/payouts";
import type { AffiliatePayoutRecord } from "./affiliate.types";

const STATUS_LABELS: Record<PayoutRecord["status"], string> = {
  queued: "Queued",
  processing: "Processing",
  paid: "Completed (NIP Instant)",
  failed: "Failed",
};

function formatPayoutDate(iso: string): string {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return "Recently";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function toAffiliatePayoutRecord(
  payout: PayoutRecord,
  account?: PayoutAccount,
): AffiliatePayoutRecord {
  return {
    id: payout.id,
    date: formatPayoutDate(payout.requestedAt),
    bank: account
      ? `${account.bankName} (•••• ${account.accountNumber.slice(-4)})`
      : "Payout account",
    gross: payout.amount,
    fee: payout.fee,
    net: payout.netAmount,
    status: STATUS_LABELS[payout.status],
  };
}
