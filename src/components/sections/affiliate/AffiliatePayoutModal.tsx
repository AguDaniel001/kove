/**
 * AffiliatePayoutModal.tsx
 * ─────────────────────────────────────────────────────────────
 * Bank withdrawal dialog and receipt view.
 * ─────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import { DaModal } from "../../ui";
import {
  useCreatePayoutAccount,
  usePayoutAccounts,
  useRequestWithdrawal,
} from "../../../features/payouts";
import { calculateWithdrawalFee } from "./affiliate.data";
import type {
  AffiliatePayoutModalProps,
  AffiliatePayoutReceipt,
} from "./affiliate.types";
import { PayoutReceiptView } from "./payout-modal/PayoutReceiptView";
import { PayoutRequestForm } from "./payout-modal/PayoutRequestForm";

export function AffiliatePayoutModal({
  open,
  onClose,
  availableBalance,
  accountName = "KOVE Affiliate",
  onSuccess,
}: AffiliatePayoutModalProps) {
  const [withdrawalAmount, setWithdrawalAmount] = useState<number>(4850);
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [payoutLoading, setPayoutLoading] = useState(false);
  const [payoutReceipt, setPayoutReceipt] =
    useState<AffiliatePayoutReceipt | null>(null);

  const accountsQuery = usePayoutAccounts({ enabled: open });
  const createAccount = useCreatePayoutAccount();
  const requestWithdrawal = useRequestWithdrawal();

  useEffect(() => {
    if (!open) return;
    setWithdrawalAmount(availableBalance);
    setBankName("");
    setAccountNumber("");
    setPayoutReceipt(null);
    // Reset only when the dialog is (re)opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const currentWithdrawalFee = calculateWithdrawalFee(withdrawalAmount);
  const currentNetAmount = Math.max(
    0,
    withdrawalAmount - currentWithdrawalFee,
  );

  const handleExecutePayout = async () => {
    if (
      !Number.isFinite(withdrawalAmount) ||
      withdrawalAmount < 500 ||
      withdrawalAmount > availableBalance ||
      !bankName ||
      !/^\d{10}$/.test(accountNumber)
    ) {
      return;
    }
    setPayoutLoading(true);

    try {
      const existingAccount = accountsQuery.data?.find(
        (account) =>
          account.accountNumber === accountNumber &&
          account.bankName === bankName,
      );
      const payoutAccountId =
        existingAccount?.id ??
        (
          await createAccount.mutateAsync({
            bankName,
            accountNumber,
            accountName,
          })
        ).id;

      const result = await requestWithdrawal.mutateAsync({
        amount: withdrawalAmount,
        payoutAccountId,
      });

      const gross = withdrawalAmount;
      const fee = result.payout.fee;
      const net = result.payout.netAmount;

      setPayoutReceipt({
        gross,
        fee,
        net,
        bank: bankName,
        account: accountNumber,
        ref: result.payout.id,
      });

      onSuccess(net, {
        id: result.payout.id,
        date: "Just now",
        bank: `${bankName.split(" ")[0]} (•••• ${accountNumber.slice(-4)})`,
        gross,
        fee,
        net,
        status: "Queued",
      });
    } catch {
      // The mutation hooks surface API errors via toast.
    } finally {
      setPayoutLoading(false);
    }
  };

  return (
    <DaModal
      open={open}
      onClose={onClose}
      labelledBy="affiliate-payout-title"
      showClose={false}
      overlayClassName="bg-black/40"
      className="rounded-3xl space-y-5"
    >
      {payoutReceipt ? (
        <PayoutReceiptView receipt={payoutReceipt} onClose={onClose} />
      ) : (
        <PayoutRequestForm
          availableBalance={availableBalance}
          withdrawalAmount={withdrawalAmount}
          setWithdrawalAmount={setWithdrawalAmount}
          bankName={bankName}
          setBankName={setBankName}
          accountNumber={accountNumber}
          setAccountNumber={setAccountNumber}
          payoutLoading={payoutLoading}
          currentWithdrawalFee={currentWithdrawalFee}
          currentNetAmount={currentNetAmount}
          onClose={onClose}
          onSubmit={handleExecutePayout}
        />
      )}
    </DaModal>
  );
}
