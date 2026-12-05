import { ShieldCheck } from "lucide-react";
import type { Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaText } from "../../../components/ui";

interface OrderSummaryProps {
  product: Product;
  affiliateHandle: string;
  affiliateCommission: number;
  totalAmount: number;
}

export function OrderSummary({
  product,
  affiliateHandle,
  affiliateCommission,
  totalAmount,
}: OrderSummaryProps) {
  return (
    <Stack
      gap="lg"
      className="lg:col-span-5 bg-white p-6 rounded-2xl border border-border-card shadow-xs"
    >
      <DaText variant="itemTitle" tag="h3" className="text-sm font-bold">
        Order Summary
      </DaText>

      <Inline gap="md" className="gap-3 pb-4 border-b border-border-soft">
        <img
          src={product.coverImage}
          alt={product.title}
          className="w-14 h-14 rounded-lg object-cover bg-neutral-100 border border-border"
        />
        <div className="flex-1 min-w-0">
          <DaText variant="itemTitle" className="truncate text-xs">
            {product.title}
          </DaText>
          <DaText variant="bodySmallMuted">
            {product.subCategory} · {product.format}
          </DaText>
          <DaText variant="valueSm" tag="p" className="mt-0.5">
            ₦{product.price.toLocaleString()}
          </DaText>
        </div>
      </Inline>

      <Stack gap="xs" className="p-3 bg-primary-muted rounded-xl text-xs">
        <Inline justify="between" className="text-primary font-semibold">
          <Inline as="span" gap="xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Affiliate Attribution</span>
          </Inline>
          <DaText variant="metaSm" tag="span" color="brand" className="font-semibold">
            Active
          </DaText>
        </Inline>
        <DaText variant="bodySmall" color="secondary">
          Referred by <strong>{affiliateHandle}</strong>. ₦
          {affiliateCommission.toLocaleString()} ({product.commissionRate}%)
          will be automatically credited to their ledger.
        </DaText>
      </Stack>

      <Stack gap="sm" className="text-xs text-neutral-600 pt-2">
        <Inline justify="between">
          <DaText variant="bodyMuted" tag="span">
            Subtotal
          </DaText>
          <DaText variant="bodyStrong" tag="span" className="tabular-nums">
            ₦{product.price.toLocaleString()}
          </DaText>
        </Inline>
        <Inline justify="between" className="text-neutral-500">
          <DaText variant="bodyMuted" tag="span">
            VAT & Processing Fee
          </DaText>
          <DaText
            variant="bodyStrong"
            tag="span"
            color="success"
            className="font-semibold"
          >
            ₦0 (Waived)
          </DaText>
        </Inline>

        <Inline
          justify="between"
          align="baseline"
          className="pt-3 border-t border-border-soft"
        >
          <DaText variant="itemTitle" tag="span" className="text-sm">
            Total
          </DaText>
          <DaText variant="statValue" tag="span" className="text-xl">
            ₦{totalAmount.toLocaleString()}
          </DaText>
        </Inline>
      </Stack>
    </Stack>
  );
}
