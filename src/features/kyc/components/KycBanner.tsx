import { Inline, Stack } from "@/layout";
import { DaButton, DaIcon, DaText } from "../../../components/ui";
import type { AuthRole } from "../../auth/types";
import { useKYCStatus } from "../hooks/useKYC";
import { kycStore } from "../store";
import type { KycStatus } from "../types";

interface BannerCopy {
  title: string;
  description: string;
  cta: string;
  accent: string;
  iconWrap: string;
}

const BANNER_COPY: Record<Exclude<KycStatus, "approved">, BannerCopy> = {
  not_started: {
    title: "Verify your identity to unlock payouts",
    description:
      "Complete a quick KYC check to withdraw earnings, join campaigns, and publish paid products.",
    cta: "Start verification",
    accent: "border-border-card bg-notice",
    iconWrap: "bg-amber-50 text-amber-700",
  },
  draft: {
    title: "Finish your verification",
    description:
      "You started KYC but haven't submitted it yet. Your saved progress will be waiting when you return.",
    cta: "Resume verification",
    accent: "border-border-card bg-notice",
    iconWrap: "bg-amber-50 text-amber-700",
  },
  pending: {
    title: "Verification is under review",
    description:
      "We're checking your details. Most reviews finish within 1–2 business days.",
    cta: "View status",
    accent: "border-border-card bg-notice",
    iconWrap: "bg-sky-50 text-sky-700",
  },
  rejected: {
    title: "Verification needs attention",
    description:
      "Some details couldn't be verified. Review the feedback and resubmit.",
    cta: "Resubmit",
    accent: "border-border-card bg-notice",
    iconWrap: "bg-rose-50 text-rose-700",
  },
  requires_action: {
    title: "More information needed",
    description:
      "Please provide the requested details so we can finish your verification.",
    cta: "Continue",
    accent: "border-border-card bg-notice",
    iconWrap: "bg-amber-50 text-amber-700",
  },
};

interface KycBannerProps {
  role: AuthRole;
  className?: string;
  enabled?: boolean;
}

/**
 * Contextual, non-aggressive KYC reminder shown on creator and affiliate
 * dashboards. Hidden once verification is approved. Clicking opens the KYC
 * modal.
 */
export function KycBanner({
  role,
  className,
  enabled = true,
}: KycBannerProps) {
  const statusQuery = useKYCStatus({ enabled });

  if (!enabled) return null;

  const status = statusQuery.data?.status ?? "not_started";
  if (status === "approved") return null;

  const copy = BANNER_COPY[status];

  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${copy.accent} ${className ?? ""}`}
      role="region"
      aria-label="Identity verification reminder"
    >
      <Inline gap="md" className="items-start gap-3">
        <span
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${copy.iconWrap}`}
        >
          <DaIcon name="shield-check" size={20} />
        </span>
        <Stack gap="none" className="min-w-0">
          <DaText variant="bodyStrong" className="text-text-primary">
            {copy.title}
          </DaText>
          <DaText variant="bodySmall" className="mt-0.5 text-text-tertiary">
            {copy.description}
          </DaText>
        </Stack>
      </Inline>

      <DaButton
        size="sm"
        onClick={() => kycStore.open(role)}
        className="shrink-0 self-start rounded-xl px-4 py-2 sm:self-auto"
        prefixIcon={status === "pending" ? "clock" : "shield-check"}
      >
        {copy.cta}
      </DaButton>
    </div>
  );
}
