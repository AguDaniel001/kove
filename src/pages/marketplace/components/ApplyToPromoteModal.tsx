import type { Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton, DaInput, DaText } from "../../../components/ui";
import { DaModal } from "../../../components/ui/modal/DaModal";
import { DaModalHeader } from "../../../components/composite";
import { DaActionBar } from "../../../components/layout";

interface ApplyToPromoteModalProps {
  product: Product;
  copiedLink: boolean;
  applicantNote: string;
  onNoteChange: (value: string) => void;
  onCopyLink: (product: Product) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function ApplyToPromoteModal({
  product,
  copiedLink,
  applicantNote,
  onNoteChange,
  onCopyLink,
  onClose,
  onSubmit,
}: ApplyToPromoteModalProps) {
  return (
    <DaModal
      open
      onClose={onClose}
      labelledBy="apply-promote-title"
      showClose={false}
      size="lg"
      className="max-w-lg rounded-2xl p-0 text-xs"
    >
      <DaModalHeader
        eyebrow="Affiliate Partnership"
        title={`Apply to Promote: ${product.title}`}
        titleId="apply-promote-title"
        description={`Published by ${product.creatorName} (${product.creatorHandle})`}
        onClose={onClose}
      />
      <Stack gap="md" className="gap-5 p-6 sm:p-7">

        <Inline
          gap="none"
          justify="between"
          className="bg-notice rounded-xl p-3.5 border border-neutral-200/80"
        >
          <div>
            <DaText
              variant="metaSm"
              tag="span"
              className="block font-medium"
            >
              Retail Price
            </DaText>
            <DaText variant="value" tag="span">
              ₦{product.price.toLocaleString()}
            </DaText>
          </div>
          <div>
            <DaText
              variant="metaSm"
              tag="span"
              className="block font-medium"
            >
              Commission Rate
            </DaText>
            <DaText variant="value" tag="span" color="brand">
              {product.commissionRate}%
            </DaText>
          </div>
          <div>
            <DaText
              variant="metaSm"
              tag="span"
              className="block font-medium"
            >
              Earnings per Sale
            </DaText>
            <DaText variant="value" tag="span" color="success">
              ₦
              {Math.round(
                (product.price * product.commissionRate) / 100,
              ).toLocaleString()}
            </DaText>
          </div>
        </Inline>

        <Stack gap="xs" className="gap-1.5">
          <DaText variant="label" tag="label" color="secondary">
            Tracking link
          </DaText>
          <Inline gap="sm">
            <DaInput
              size="sm"
              variant="filled"
              containerClassName="flex-1 min-w-0"
              labelAlign="left"
              aria-label="Tracking link"
              type="text"
              readOnly
              value={`https://kove.network/buy/${product.id}?ref=aff_${product.id.slice(5, 12)}`}
              inputClassName="font-mono text-[11px] text-neutral-700 select-all"
            />
            <DaButton
              type="button"
              size="sm"
              prefixIcon={copiedLink ? "check" : "copy"}
              onClick={() => onCopyLink(product)}
              className="shrink-0 rounded-lg px-3 py-2 font-medium"
            >
              {copiedLink ? "Copied!" : "Copy Link"}
            </DaButton>
          </Inline>
          <DaText variant="metaSm" tag="span">
            30-day cookie attribution.
          </DaText>
        </Stack>

        <Stack as="form" onSubmit={onSubmit} gap="md">
          <div>
            <DaText variant="label" tag="label" color="secondary" className="mb-1 block">
              Note to creator (optional)
            </DaText>
            <textarea
              rows={3}
              value={applicantNote}
              onChange={(e) => onNoteChange(e.target.value)}
              placeholder="How will you promote this?"
              className="w-full p-2.5 bg-field border border-border rounded-lg text-xs focus:bg-white focus:outline-none resize-none leading-relaxed"
            />
          </div>

          <DaActionBar align="end" className="pt-2">
            <DaButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
              className="rounded-lg px-4 py-2 font-medium"
            >
              Cancel
            </DaButton>
            <DaButton
              type="submit"
              size="sm"
              prefixIcon="check-circle"
              className="rounded-lg px-5 py-2 font-semibold shadow-xs"
            >
              Submit Application & Activate
            </DaButton>
          </DaActionBar>
        </Stack>
      </Stack>
    </DaModal>
  );
}
