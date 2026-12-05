import type { Dispatch, SetStateAction } from "react";
import { Inline, Stack } from "@/layout";
import { DaButton, DaInput, DaSelect, DaText } from "../../../ui";
import { AFFILIATE_PAYOUT_BANKS } from "../affiliate.data";
import { DaModalHeader } from "../../../composite";

interface PayoutRequestFormProps {
  availableBalance: number;
  withdrawalAmount: number;
  setWithdrawalAmount: Dispatch<SetStateAction<number>>;
  bankName: string;
  setBankName: Dispatch<SetStateAction<string>>;
  accountNumber: string;
  setAccountNumber: Dispatch<SetStateAction<string>>;
  payoutLoading: boolean;
  currentWithdrawalFee: number;
  currentNetAmount: number;
  onClose: () => void;
  onSubmit: () => void;
}

export function PayoutRequestForm({
  availableBalance,
  withdrawalAmount,
  setWithdrawalAmount,
  bankName,
  setBankName,
  accountNumber,
  setAccountNumber,
  payoutLoading,
  currentWithdrawalFee,
  currentNetAmount,
  onClose,
  onSubmit,
}: PayoutRequestFormProps) {
  return (
    <>
      <DaModalHeader
        title="Request Bank Payout"
        titleId="affiliate-payout-title"
        description="Withdraw to your bank."
        icon="wallet"
        tone="brand"
        onClose={onClose}
        closeLabel="Close payout dialog"
      />

      <Stack gap="md" className="text-xs">
        <div>
          <DaInput
            type="number"
            label="Amount (₦)"
            helperText={`Available: ₦${availableBalance.toLocaleString()} · Min: ₦500`}
            prefixIcon="dollar-sign"
            size="md"
            variant="filled"
            min={500}
            max={availableBalance}
            required
            value={withdrawalAmount || ""}
            onChange={(event) =>
              setWithdrawalAmount(Number(event.target.value))
            }
            inputClassName="font-mono font-bold"
          />
          <DaText variant="metaSm" className="text-text-muted mt-2">
            Fee: ₦{currentWithdrawalFee.toLocaleString()} · Bank receives: ₦
            {currentNetAmount.toLocaleString()}
          </DaText>
        </div>

        <div>
          <DaSelect
            label="Bank"
            prefixIcon="building"
            size="md"
            variant="filled"
            value={bankName}
            onChange={(event) => setBankName(event.target.value)}
            placeholder="Select your bank"
            required
            options={AFFILIATE_PAYOUT_BANKS.map((bank) => ({
              value: bank,
              label: bank,
            }))}
          />
        </div>

        <div>
          <DaInput
            label="Account number"
            type="text"
            value={accountNumber}
            onChange={(event) =>
              setAccountNumber(event.target.value.replace(/\D/g, "").slice(0, 10))
            }
            inputMode="numeric"
            maxLength={10}
            required
            inputClassName="font-mono font-bold"
            size="md"
            variant="filled"
          />
        </div>
      </Stack>

      <Inline gap="md" className="gap-3 pt-2">
        <DaButton
          variant="secondary"
          size="sm"
          onClick={onClose}
          className="flex-1 rounded-xl py-2.5 text-neutral-700"
        >
          Cancel
        </DaButton>
        <DaButton
          size="sm"
          onClick={onSubmit}
          disabled={
            payoutLoading ||
              !Number.isFinite(withdrawalAmount) ||
              withdrawalAmount < 500 ||
              withdrawalAmount > availableBalance ||
              !bankName ||
              !/^\d{10}$/.test(accountNumber)
          }
          className="flex-1 rounded-xl py-2.5 font-bold"
        >
          {payoutLoading ? "Requesting..." : "Request payout"}
        </DaButton>
      </Inline>
    </>
  );
}
