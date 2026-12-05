import type { AuthUser, UserRole } from "../../types";
import { DaButton, DaText } from "../ui";

interface MobileNavbarFooterProps {
  currentUser: AuthUser | null;
  onClose: () => void;
  onOpenAuth: (role?: UserRole, mode?: "signin" | "register") => void;
  onOpenMobilePreview: () => void;
  onSignOut: () => void;
}

export function MobileNavbarFooter({
  currentUser,
  onClose,
  onOpenAuth,
  onOpenMobilePreview,
  onSignOut,
}: MobileNavbarFooterProps) {
  const roleLabel =
    currentUser?.role === "creator"
      ? "Creator Account"
      : currentUser?.role === "affiliate"
        ? "Affiliate Account"
        : "Buyer Account";

  return (
    <div className="shrink-0 space-y-3 border-t border-border-soft p-5">
      {currentUser ? (
        <div className="rounded-xl border border-border-soft bg-notice p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <DaText variant="bodyStrong" className="truncate text-text-primary">
                {currentUser.name}
              </DaText>
              <DaText variant="overline" tag="p" className="mt-0.5 text-primary">
                {roleLabel}
              </DaText>
            </div>
            <DaButton
              variant="secondary"
              size="none"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              prefixIcon="log-out"
              className="shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] text-red-600 hover:bg-red-50"
            >
              Sign Out
            </DaButton>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <DaButton
            variant="secondary"
            size="sm"
            onClick={() => {
              onOpenAuth(undefined, "signin");
              onClose();
            }}
            className="rounded-xl px-4 py-2.5 text-xs"
          >
            Sign In
          </DaButton>
          <DaButton
            size="sm"
            onClick={() => {
              onOpenAuth(undefined, "register");
              onClose();
            }}
            className="rounded-xl px-4 py-2.5 text-xs"
          >
            Sign Up
          </DaButton>
        </div>
      )}

      <DaButton
        variant="secondary"
        size="sm"
        fullWidth
        onClick={() => {
          onOpenMobilePreview();
          onClose();
        }}
        className="rounded-xl px-4 py-3 text-xs"
        prefixIcon="smartphone"
      >
        <DaText tag="span" variant="bodySmall" className="text-inherit">
          Mobile Mockups
        </DaText>
      </DaButton>
    </div>
  );
}
