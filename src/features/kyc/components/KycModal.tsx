import { Stack } from "@/layout";
import {
  DaAlert,
  DaButton,
  DaIcon,
  DaModal,
  DaText,
} from "../../../components/ui";
import { DaModalHeader } from "../../../components/composite";
import { toast } from "@/lib/toast";
import {
  useKYCDraft,
  useKYCStatus,
  useResubmitKYC,
  useSaveKYCDraft,
  useSubmitKYC,
  useUploadKYCDocument,
} from "../hooks/useKYC";
import { kycStore, useKycStore } from "../store";
import type { KycStatus } from "../types";
import { KycForm } from "./KycForm";

const MODAL_COPY: Record<
  KycStatus,
  { title: string; description: string }
> = {
  not_started: {
    title: "Verify your identity",
    description:
      "A quick identity check unlocks payouts, campaigns, and paid products.",
  },
  draft: {
    title: "Finish your verification",
    description: "Pick up where you left off and submit your details.",
  },
  pending: {
    title: "Verification under review",
    description: "Your details have been submitted. No action is needed now.",
  },
  approved: {
    title: "Identity verified",
    description: "Your KYC is complete. Payouts and campaigns are unlocked.",
  },
  rejected: {
    title: "Verification needs attention",
    description: "Review the feedback below and resubmit your details.",
  },
  requires_action: {
    title: "More information needed",
    description: "Please provide the requested details to continue.",
  },
};

function PendingPanel({ onClose }: { onClose: () => void }) {
  return (
    <Stack gap="lg" align="center" className="py-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-sky-700">
        <DaIcon name="clock" size={26} />
      </span>
      <div>
        <DaText variant="itemTitle" className="text-text-primary">
          We're reviewing your details
        </DaText>
        <DaText variant="bodySmall" className="mx-auto mt-1 max-w-sm text-text-tertiary">
          Most reviews finish within 1–2 business days. You'll get a
          notification as soon as it's done.
        </DaText>
      </div>
      <DaButton
        variant="secondary"
        size="sm"
        onClick={onClose}
        className="rounded-xl px-4 py-2"
      >
        Close
      </DaButton>
    </Stack>
  );
}

function ApprovedPanel({ onClose }: { onClose: () => void }) {
  return (
    <Stack gap="lg" align="center" className="py-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <DaIcon name="check-circle" size={26} />
      </span>
      <div>
        <DaText variant="itemTitle" className="text-text-primary">
          You're verified
        </DaText>
        <DaText variant="bodySmall" className="mx-auto mt-1 max-w-sm text-text-tertiary">
          Your identity is confirmed. You can now request payouts and join
          campaigns. Payout accounts are set up separately.
        </DaText>
      </div>
      <DaButton
        variant="secondary"
        size="sm"
        onClick={onClose}
        className="rounded-xl px-4 py-2"
      >
        Done
      </DaButton>
    </Stack>
  );
}

interface KycModalProps {
  enabled?: boolean;
}

/**
 * Global KYC modal. Mounted once at the app root; opened by the KYC banner or
 * any contextual verification prompt.
 */
export function KycModal({ enabled = true }: KycModalProps) {
  const kyc = useKycStore();
  const queryEnabled = enabled && kyc.isOpen;
  const statusQuery = useKYCStatus({ enabled: queryEnabled });
  const draftQuery = useKYCDraft({ enabled: queryEnabled });
  const saveDraft = useSaveKYCDraft();
  const submitKyc = useSubmitKYC();
  const resubmitKyc = useResubmitKYC();
  const uploadDocument = useUploadKYCDocument();

  if (!enabled || !kyc.isOpen) return null;

  const status = statusQuery.data?.status ?? "not_started";
  const role = statusQuery.data?.role ?? kyc.role ?? "creator";
  const copy = MODAL_COPY[status];
  const isResubmission = status === "rejected" || status === "requires_action";
  const showForm =
    status === "not_started" || status === "draft" || isResubmission;

  return (
    <DaModal
      open
      onClose={kycStore.close}
      labelledBy="kyc-title"
      showClose={false}
      size="lg"
      className="max-w-2xl rounded-2xl p-0 max-h-[92vh] overflow-y-auto"
    >
      <DaModalHeader
        eyebrow="Identity verification"
        title={copy.title}
        titleId="kyc-title"
        description={copy.description}
        icon="shield-check"
        tone="emerald"
        onClose={kycStore.close}
        closeLabel="Close verification dialog"
        className="px-6 py-4"
      />

      <div className="p-6">
        {status === "pending" && <PendingPanel onClose={kycStore.close} />}
        {status === "approved" && <ApprovedPanel onClose={kycStore.close} />}

        {showForm && draftQuery.isLoading && (
          <DaText
            variant="bodySmall"
            className="py-6 text-center text-text-tertiary"
          >
            Loading verification details…
          </DaText>
        )}

        {showForm && !draftQuery.isLoading && (
          <Stack gap="lg">
            {isResubmission && (
              <DaAlert variant="error">
                {statusQuery.data?.rejectionReason ||
                  "Some details couldn't be verified. Please review and resubmit."}
              </DaAlert>
            )}
            <KycForm
              role={role}
              draft={draftQuery.data ?? null}
              documentFile={null}
              isResubmission={isResubmission}
              onSaveDraft={(draft) => {
                saveDraft.mutate(draft, {
                  onSuccess: () => toast.info("Verification draft saved."),
                });
              }}
              onSubmit={async (draft, file) => {
                try {
                  if (file) {
                    await uploadDocument.mutateAsync({ file });
                  }
                  if (isResubmission) {
                    await resubmitKyc.mutateAsync(draft);
                  } else {
                    await submitKyc.mutateAsync(draft);
                  }
                  toast.success("Verification submitted for review.");
                  kycStore.close();
                } catch {
                  // The mutation hooks surface API errors via toast.
                }
              }}
              onCancel={kycStore.close}
            />
          </Stack>
        )}
      </div>
    </DaModal>
  );
}
