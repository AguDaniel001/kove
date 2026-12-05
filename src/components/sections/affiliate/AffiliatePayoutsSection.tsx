/**
 * AffiliatePayoutsSection.tsx
 * ─────────────────────────────────────────────────────────────
 * Withdrawable balance and payout history.
 * ─────────────────────────────────────────────────────────────
 */

import { Stack } from "@/layout";
import { DaButton, DaIcon, DaText } from "../../ui";
import type { AffiliatePayoutsSectionProps } from "./affiliate.types";

export function AffiliatePayoutsSection({
  availableBalance,
  pendingBalance,
  payoutHistory,
  isLoading = false,
  onOpenPayout,
}: AffiliatePayoutsSectionProps) {
  return (
    <Stack gap="lg">
      {/* Payout Hero Card with Fee Policy Breakdown */}
      <Stack
        gap="lg"
        className="bg-gradient-to-r from-cta to-primary text-white p-6 sm:p-8 rounded-3xl shadow-md"
      >
        <Stack
          gap="md"
          justify="between"
          className="sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-xs text-neutral-300 font-medium">
              Available Cleared Balance
            </span>
            <div className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums mt-1">
              ₦{availableBalance.toLocaleString()}
            </div>
            <span className="text-xs text-neutral-300 mt-1 block">
              Pending Clearance: ₦{pendingBalance.toLocaleString()} (Auto-clears
              after 24h)
            </span>
          </div>

          <DaButton
            variant="secondary"
            size="sm"
            onClick={onOpenPayout}
            disabled={availableBalance <= 0}
            prefixIcon="wallet"
            className="px-6 py-3 rounded-2xl text-xs sm:text-sm self-start sm:self-auto"
          >
            Withdraw Earnings
          </DaButton>
        </Stack>

        <DaText variant="bodySmall" className="text-neutral-300">
          A ₦1–₦10 withdrawal fee applies.
        </DaText>
      </Stack>

      {/* Payout Transaction History Table */}
      <div className="bg-surface rounded-3xl border border-border-card shadow-xs overflow-hidden">
        <div className="p-5 border-b border-border-faint sm:p-6">
          <DaText variant="sectionTitleSm" tag="h3" className="text-text-primary">
            Payout history
          </DaText>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-notice text-text-muted border-b border-border-soft font-semibold">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Bank</th>
                <th className="px-6 py-3 text-right">Net Received</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle font-mono">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center font-sans text-text-tertiary"
                  >
                    Loading payout history…
                  </td>
                </tr>
              ) : payoutHistory.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center font-sans text-text-tertiary"
                  >
                    No payouts yet. Your withdrawal history will appear here.
                  </td>
                </tr>
              ) : (
                payoutHistory.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-neutral-50/60 transition-colors"
                  >
                    <td className="px-6 py-4 font-sans text-text-tertiary">
                      {item.date}
                    </td>
                    <td className="px-6 py-4 font-sans text-neutral-700">
                      {item.bank}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-emerald-700">
                      ₦{item.net.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-sans">
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md font-semibold">
                        <DaIcon
                          name="check-circle"
                          size={12}
                          className="text-emerald-600"
                        />
                        <span>{item.status}</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Stack>
  );
}
