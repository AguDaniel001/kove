import type { AuthUser } from "../../../types";
import {
  DaAvatar,
  DaBadge,
  DaButton,
  DaIcon,
  DaInput,
  DaText,
} from "../../../components/ui";
import { Cluster, Grid, Stack } from "@/layout";

interface AccountSectionProps {
  currentUser: AuthUser | null;
  roleLabel: string;
  isGuest: boolean;
  fullName: string;
  email: string;
  phone: string;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onReset: () => void;
  onSave: () => void;
  showToast: (message: string) => void;
}

export function AccountSection({
  currentUser,
  roleLabel,
  isGuest,
  fullName,
  email,
  phone,
  onFullNameChange,
  onEmailChange,
  onPhoneChange,
  onReset,
  onSave,
  showToast,
}: AccountSectionProps) {
  return (
    <>
      <div className="border-b border-border-soft p-5 sm:p-6">
        <DaText variant="sectionTitle" tag="h2" className="text-text-primary">Account details</DaText>
        <DaText variant="bodySmall" className="mt-1 text-text-tertiary">
          This information appears on your KOVE account and workspace.
        </DaText>
      </div>

      <Stack gap="lg" className="p-5 sm:p-6">
        <Stack
          gap="md"
          className="rounded-2xl bg-notice p-4 sm:flex-row sm:items-center"
        >
          <DaAvatar
            src={currentUser?.avatar}
            name={currentUser?.name ?? "Guest"}
            size="xl"
          />
          <div className="min-w-0 flex-1">
            <DaText variant="bodyStrong" className="text-text-primary">
              {currentUser?.name ?? "Guest User"}
            </DaText>
            <DaText variant="bodySmall" className="mt-0.5 text-text-tertiary">
              {currentUser?.email ?? "No email connected"}
            </DaText>
            <Cluster gap="sm" className="mt-2 gap-1.5">
              <DaBadge>{roleLabel}</DaBadge>
              {currentUser?.isVerified && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  <DaIcon name="check-circle" size={11} />
                  Phone verified
                </span>
              )}
            </Cluster>
          </div>
          <DaButton
            size="sm"
            variant="secondary"
            disabled={isGuest}
            onClick={() => showToast("Profile photo uploads are coming soon.")}
          >
            Change photo
          </DaButton>
        </Stack>

        <Grid gap="md" className="grid-cols-1 gap-5 sm:grid-cols-2">
          <DaInput
            label="Full name"
            prefixIcon="user"
            value={fullName}
            onChange={(event) => onFullNameChange(event.target.value)}
            placeholder="Your full name"
            disabled={isGuest}
          />
          <DaInput
            label="Email address"
            type="email"
            prefixIcon="mail"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="you@example.com"
            disabled={isGuest}
          />
          <DaInput
            label="Phone number"
            type="tel"
            prefixIcon="phone"
            value={phone}
            onChange={(event) => onPhoneChange(event.target.value)}
            placeholder="+234 800 000 0000"
            helperText="Used for OTP sign-in and payout verification."
            disabled={isGuest}
            containerClassName="sm:col-span-2"
          />
        </Grid>
      </Stack>

      <Stack
        gap="sm"
        className="flex-col-reverse border-t border-border-soft bg-notice/50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6"
      >
        <DaButton variant="secondary" size="sm" onClick={onReset}>
          Discard
        </DaButton>
        <DaButton size="sm" onClick={onSave}>
          Save changes
        </DaButton>
      </Stack>
    </>
  );
}
