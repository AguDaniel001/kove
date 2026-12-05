/**
 * DaProfileMenu.tsx
 * ─────────────────────────────────────────────────────────────
 * Profile button and account dropdown for the top bar.
 *
 * Sits inside both the marketing navbar and every dashboard
 * header, so `mode` decides what a signed-out visitor sees:
 *
 *   "marketing" → Sign In / Sign Up actions
 *   "app"       → neutral guest profile chip (no auth CTAs)
 *
 * Usage
 * ─────
 *   <DaProfileMenu
 *     currentUser={currentUser}
 *     onNavigate={onNavigate}
 *     onSignOut={handleSignOut}
 *     mode="app"
 *   />
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import { useDropdown } from "../../hooks/useDropdown";
import type { AuthUser, ViewMode } from "../../types";
import { DaAvatar, DaButton } from "../ui";
import { DaProfileMenuDropdown } from "./profile-menu/DaProfileMenuDropdown";

export interface DaProfileMenuProps {
  currentUser: AuthUser | null;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
  /** "marketing" shows Sign In / Sign Up; "app" never does. */
  mode?: "marketing" | "app";
  workspace?: "creator" | "affiliate";
  className?: string;
}

export function DaProfileMenu({
  currentUser,
  onNavigate,
  onSignOut,
  mode = "marketing",
  workspace = "creator",
  className,
}: DaProfileMenuProps) {
  const { ref, open, toggle, close } = useDropdown();

  /* Signed-out visitors outside the app keep the marketing CTAs. */
  if (!currentUser) {
    if (mode !== "app") {
      return (
        <div className={cn("flex items-center gap-2", className)}>
          <DaButton
            variant="secondary"
            size="sm"
            prefixIcon="phone"
            type="button"
            onClick={() => onNavigate("login")}
            className="rounded-lg px-3 py-1.5 text-xs"
          >
            Sign In
          </DaButton>
          <DaButton
            size="sm"
            type="button"
            onClick={() => onNavigate("signup")}
            className="rounded-lg px-3.5 py-1.5 text-xs"
          >
            Sign Up
          </DaButton>
        </div>
      );
    }

    /* Dashboards: show the profile chip itself, never auth CTAs. */
    return (
      <div
        className={cn("rounded-full p-0.5", className)}
        title="Not signed in"
      >
        <DaAvatar name="Guest" size="sm" />
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <DaButton
        variant="ghost"
        size="none"
        type="button"
        onClick={toggle}
        aria-label={`${currentUser.name} account menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="items-center justify-center rounded-full border border-transparent p-0.5 hover:border-border hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <DaAvatar src={currentUser.avatar} name={currentUser.name} size="sm" />
      </DaButton>

      {open && (
        <DaProfileMenuDropdown
          user={currentUser}
          workspace={workspace}
          onNavigate={onNavigate}
          onSignOut={onSignOut}
          onClose={close}
        />
      )}
    </div>
  );
}

export type { DaProfileMenuProps as ProfileMenuProps };
