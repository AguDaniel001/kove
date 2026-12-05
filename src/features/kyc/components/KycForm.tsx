import { useId, useState } from "react";
import type { ChangeEvent } from "react";
import { Grid, Stack } from "@/layout";
import {
  DaAlert,
  DaButton,
  DaIcon,
  DaInput,
  DaSelect,
  DaText,
} from "../../../components/ui";
import type { DaSelectOption } from "../../../components/ui";
import type { AuthRole } from "../../auth/types";
import { EMPTY_KYC_FORM, getKycSchema, toFieldErrors } from "../schemas";
import type {
  AffiliatePlatform,
  KycDraft,
  KycFormState,
  KycIdType,
} from "../types";

const ID_TYPE_OPTIONS: DaSelectOption[] = [
  { value: "nin", label: "National ID (NIN)" },
  { value: "passport", label: "International Passport" },
  { value: "drivers_license", label: "Driver's License" },
  { value: "voters_card", label: "Voter's Card" },
];

const PLATFORM_OPTIONS: DaSelectOption[] = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "youtube", label: "YouTube" },
  { value: "x", label: "X (Twitter)" },
  { value: "blog", label: "Blog / Newsletter" },
  { value: "other", label: "Other" },
];

function toFormState(draft: KycDraft | null): KycFormState {
  if (!draft) return EMPTY_KYC_FORM;
  const { role: _role, ...rest } = draft;
  void _role;
  return { ...EMPTY_KYC_FORM, ...rest };
}

interface KycFormProps {
  role: AuthRole;
  draft: KycDraft | null;
  documentFile: File | null;
  isResubmission?: boolean;
  onSaveDraft: (draft: KycDraft, file: File | null) => void;
  onSubmit: (draft: KycDraft, file: File | null) => void;
  onCancel: () => void;
}

/**
 * Role-aware KYC form. Validates with the shared Zod schemas and keeps BVN /
 * document data in memory only.
 */
export function KycForm({
  role,
  draft,
  documentFile,
  isResubmission = false,
  onSaveDraft,
  onSubmit,
  onCancel,
}: KycFormProps) {
  const fileInputId = useId();
  const [form, setForm] = useState<KycFormState>(() => toFormState(draft));
  const [document, setDocument] = useState<File | null>(documentFile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [documentError, setDocumentError] = useState<string | null>(null);

  const update = <K extends keyof KycFormState>(
    key: K,
    value: KycFormState[K],
  ) => {
    setForm(
      (previous) => ({ ...previous, [key]: value }) as KycFormState,
    );
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setDocument(file);
    setDocumentError(null);
  };

  const handleSubmit = () => {
    const result = getKycSchema(role).safeParse(form);

    if (!result.success) {
      setErrors(toFieldErrors(result.error));
      return;
    }

    if (!document) {
      setErrors({});
      setDocumentError("Upload a government-issued ID to continue.");
      return;
    }

    setErrors({});
    setDocumentError(null);
    onSubmit({ ...form, role }, document);
  };

  const handleSaveDraft = () => {
    onSaveDraft({ ...form, role }, document);
  };

  return (
    <Stack gap="lg">
      <div className="rounded-xl bg-notice p-3 text-[11px] leading-relaxed text-neutral-600">
        Your information is encrypted and used only to verify your identity.
        KOVE never stores your BVN or documents on this device.
      </div>

      <Stack gap="md">
        <DaText variant="bodyStrong" className="text-text-primary">
          Identity details
        </DaText>

        <Grid gap="md" className="grid-cols-1 gap-4 sm:grid-cols-2">
          <DaInput
            label="Full legal name"
            prefixIcon="user"
            value={form.legalName}
            onChange={(event) => update("legalName", event.target.value)}
            placeholder="As shown on your ID"
            error={errors.legalName}
            containerClassName="sm:col-span-2"
          />
          <DaInput
            label="Date of birth"
            value={form.dateOfBirth}
            onChange={(event) => update("dateOfBirth", event.target.value)}
            placeholder="YYYY-MM-DD"
            maxLength={10}
            error={errors.dateOfBirth}
          />
          <DaInput
            label="BVN"
            prefixIcon="lock"
            value={form.bvn}
            onChange={(event) => update("bvn", event.target.value)}
            placeholder="11-digit BVN"
            inputMode="numeric"
            maxLength={11}
            error={errors.bvn}
          />
          <DaSelect
            label="ID type"
            prefixIcon="file-text"
            options={ID_TYPE_OPTIONS}
            value={form.idType}
            onChange={(event) =>
              update("idType", event.target.value as KycIdType)
            }
            error={errors.idType}
          />
          <DaInput
            label="ID number"
            value={form.idNumber}
            onChange={(event) => update("idNumber", event.target.value)}
            placeholder="Enter your ID number"
            error={errors.idNumber}
          />
          <DaInput
            label="Residential address"
            value={form.address}
            onChange={(event) => update("address", event.target.value)}
            placeholder="Street, area"
            error={errors.address}
            containerClassName="sm:col-span-2"
          />
          <DaInput
            label="City"
            value={form.city}
            onChange={(event) => update("city", event.target.value)}
            placeholder="Lagos"
            error={errors.city}
          />
        </Grid>
      </Stack>

      {role === "creator" ? (
        <Stack gap="md">
          <DaText variant="bodyStrong" className="text-text-primary">
            Business details <span className="font-normal text-text-muted">(optional)</span>
          </DaText>
          <Grid gap="md" className="grid-cols-1 gap-4 sm:grid-cols-2">
            <DaInput
              label="Business name"
              prefixIcon="building"
              value={form.businessName}
              onChange={(event) => update("businessName", event.target.value)}
              placeholder="Registered business name"
              error={errors.businessName}
            />
            <DaInput
              label="Registration number"
              value={form.businessRegistrationNumber}
              onChange={(event) =>
                update("businessRegistrationNumber", event.target.value)
              }
              placeholder="RC number"
              error={errors.businessRegistrationNumber}
            />
          </Grid>
        </Stack>
      ) : (
        <Stack gap="md">
          <DaText variant="bodyStrong" className="text-text-primary">
            Promotion channel
          </DaText>
          <Grid gap="md" className="grid-cols-1 gap-4 sm:grid-cols-2">
            <DaInput
              label="Audience niche"
              value={form.audienceNiche}
              onChange={(event) => update("audienceNiche", event.target.value)}
              placeholder="e.g. Tech & productivity"
              error={errors.audienceNiche}
            />
            <DaSelect
              label="Primary platform"
              options={PLATFORM_OPTIONS}
              value={form.primaryPlatform}
              onChange={(event) =>
                update(
                  "primaryPlatform",
                  event.target.value as AffiliatePlatform,
                )
              }
              error={errors.primaryPlatform}
            />
            <DaInput
              label="Profile URL"
              type="url"
              prefixIcon="link"
              value={form.primaryPlatformUrl}
              onChange={(event) =>
                update("primaryPlatformUrl", event.target.value)
              }
              placeholder="https://instagram.com/yourhandle"
              error={errors.primaryPlatformUrl}
              containerClassName="sm:col-span-2"
            />
          </Grid>
        </Stack>
      )}

      <Stack gap="sm">
        <DaText variant="bodyStrong" className="text-text-primary">
          ID document
        </DaText>
        <DaText variant="bodySmall" className="text-text-tertiary">
          Upload a clear photo or PDF of your government-issued ID. Max 5MB.
        </DaText>
        <label
          htmlFor={fileInputId}
          className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-border-card bg-notice px-4 py-3 text-xs transition-colors hover:border-primary/40"
        >
          <span className="flex min-w-0 items-center gap-2">
            <DaIcon
              name="file-text"
              size={16}
              className="shrink-0 text-text-muted"
            />
            <span className="truncate text-text-secondary">
              {document ? document.name : "Choose a file"}
            </span>
          </span>
          <span className="shrink-0 rounded-lg border border-border-soft bg-white px-3 py-1.5 font-semibold text-text-primary">
            Browse
          </span>
          <input
            id={fileInputId}
            type="file"
            accept="image/*,application/pdf"
            className="sr-only"
            onChange={handleFileChange}
          />
        </label>
        {documentError && (
          <DaAlert size="sm" variant="error">
            {documentError}
          </DaAlert>
        )}
      </Stack>

      <div className="flex flex-col-reverse gap-2 border-t border-border-soft pt-4 sm:flex-row sm:justify-end">
        <DaButton
          variant="secondary"
          size="sm"
          onClick={onCancel}
          className="rounded-xl px-4 py-2"
        >
          Cancel
        </DaButton>
        <DaButton
          variant="secondary"
          size="sm"
          onClick={handleSaveDraft}
          className="rounded-xl px-4 py-2"
        >
          Save draft
        </DaButton>
        <DaButton
          size="sm"
          onClick={handleSubmit}
          className="rounded-xl px-4 py-2"
        >
          {isResubmission ? "Resubmit verification" : "Submit verification"}
        </DaButton>
      </div>
    </Stack>
  );
}
