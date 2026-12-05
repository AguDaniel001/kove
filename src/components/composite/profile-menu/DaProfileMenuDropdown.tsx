import type { AuthUser } from "../../../types";
import { DaAvatar, DaButton, DaIcon, DaText } from "../../ui";
import { DaDivider } from "../../layout";

interface DaProfileMenuDropdownProps {
  user: AuthUser;
  workspace: "creator" | "affiliate";
  onNavigate: (view: "creator-studio" | "affiliate-dashboard" | "profile-settings" | "settings") => void;
  onSignOut: () => void;
  onClose: () => void;
}

export function DaProfileMenuDropdown({
  user,
  workspace,
  onNavigate,
  onSignOut,
  onClose,
}: DaProfileMenuDropdownProps) {
  const roleLabel =
    user.role === "creator"
      ? "Creator Account"
      : user.role === "affiliate"
        ? "Affiliate Account"
        : "Buyer Account";

  return (
    <div
      role="menu"
      className="absolute right-0 z-50 mt-2 w-64 animate-in rounded-2xl border border-border bg-white p-3 shadow-xl duration-100 fade-in zoom-in-95"
    >
      <div className="flex items-center gap-2.5 px-1 pb-3">
        <DaAvatar src={user.avatar} name={user.name} size="md" />
        <div className="min-w-0">
          <DaText tag="p" size="xs" weight="bold" color="primary" truncate>
            {user.name}
          </DaText>
          <DaText
            tag="p"
            size="2xs"
            weight="semibold"
            color="brand"
            className="mt-0.5 flex items-center gap-1"
          >
            <DaIcon
              name={
                user.role === "creator"
                  ? "layers"
                  : user.role === "affiliate"
                    ? "share"
                    : "user"
              }
              size={10}
            />
            <span>{roleLabel}</span>
          </DaText>
        </div>
      </div>

      <DaDivider tone="soft" />

      {user.role === "creator" && (
        <div className="py-2">
          <DaText
            tag="p"
            size="3xs"
            weight="bold"
            color="muted"
            uppercase
            tracking="wider"
            className="px-2.5 pb-1.5"
          >
            Workspace
          </DaText>
          <div className="grid grid-cols-2 gap-0 rounded-lg bg-surface-subtle p-1">
            <DaButton
              variant={workspace === "creator" ? "tabActive" : "tab"}
              size="xs"
              type="button"
              onClick={() => {
                onNavigate("creator-studio");
                onClose();
              }}
              className="items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px]"
              prefixIcon="layers"
            >
              Creator
            </DaButton>
            <DaButton
              variant={workspace === "affiliate" ? "tabActive" : "tab"}
              size="xs"
              type="button"
              onClick={() => {
                onNavigate("affiliate-dashboard");
                onClose();
              }}
              className="items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-[11px]"
              prefixIcon="share"
            >
              Affiliate
            </DaButton>
          </div>
        </div>
      )}

      <DaDivider tone="soft" />
      <div className="space-y-1 py-2">
        <DaButton
          variant="ghost"
          size="none"
          type="button"
          onClick={() => {
            onNavigate("profile-settings");
            onClose();
          }}
          className="w-full items-center justify-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-neutral-700"
          prefixIcon="user"
        >
          Profile Settings
        </DaButton>
        <DaButton
          variant="ghost"
          size="none"
          type="button"
          onClick={() => {
            onNavigate("settings");
            onClose();
          }}
          className="w-full items-center justify-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-neutral-700"
          prefixIcon="user-cog"
        >
          Account Settings
        </DaButton>
      </div>
      <DaDivider tone="soft" />
      <div className="pt-2">
        <DaButton
          variant="ghost"
          size="none"
          type="button"
          onClick={() => {
            onSignOut();
            onClose();
          }}
          className="w-full items-center justify-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-red-600"
          prefixIcon="log-out"
        >
          Sign Out
        </DaButton>
      </div>
    </div>
  );
}
