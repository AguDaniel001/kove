/**
 * DaAccountMenu.tsx
 * ─────────────────────────────────────────────────────────────
 * Notification bell + profile menu for the top bar of marketing
 * pages and dashboard headers.
 *
 * The profile side is delegated to DaProfileMenu, so the guest
 * placeholder, signed-in trigger, and account dropdown all come
 * from one design-system component.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../lib/utils/utils";
import { useDropdown } from "../../hooks/useDropdown";
import type { AppNotification, AuthUser, ViewMode } from "../../types";
import { DaButton, DaIcon, DaText } from "../ui";
import { DaProfileMenu } from "./DaProfileMenu";

/**
 * Lightweight static preview for the navbar dropdown. The full notifications
 * page is API-driven; keeping the preview static avoids an extra fetch on
 * marketing pages before sign-in.
 */
const NOTIFICATION_PREVIEW: AppNotification[] = [
  {
    id: "preview-commission",
    title: "Affiliate commission credited",
    detail: "Order #KOVE-8429 via your referral link",
    body: "Your commission for order #KOVE-8429 has been cleared.",
    time: "10 mins ago",
    category: "commission",
    unread: true,
    actionLabel: "View payout history",
  },
  {
    id: "preview-application",
    title: "Application approved",
    detail: "Your campaign link is now active",
    body: "Your promotion application was approved.",
    time: "2 hours ago",
    category: "application",
    unread: true,
    actionLabel: "Open tracking links",
  },
];

export interface DaAccountMenuProps {
  currentUser: AuthUser | null;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
  /**
   * "marketing" shows Sign In / Sign Up for signed-out visitors.
   * "app" is used inside dashboards, where auth CTAs are not shown.
   */
  mode?: "marketing" | "app";
  workspace?: "creator" | "affiliate";
  className?: string;
}

export function DaAccountMenu({
  currentUser,
  onNavigate,
  onSignOut,
  mode = "marketing",
  workspace = "creator",
  className,
}: DaAccountMenuProps) {
  const notificationsMenu = useDropdown();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Notifications */}
      <div className="relative" ref={notificationsMenu.ref}>
        <DaButton
          variant="ghost"
          size="none"
          type="button"
          onClick={notificationsMenu.toggle}
          aria-label="Notifications"
          aria-expanded={notificationsMenu.open}
          className="relative rounded-full border border-transparent p-2 text-text-muted hover:border-border hover:bg-surface-subtle hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <span
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-surface"
            aria-hidden
          />
          <DaIcon name="bell" size={16} className="text-primary stroke-2" />
        </DaButton>

        {notificationsMenu.open && (
          <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-border bg-white p-3 shadow-xl sm:w-80">
            <div className="flex items-center justify-between border-b border-border-soft pb-2">
              <DaText size="xs" weight="semibold" color="primary">
                Activity Alerts
              </DaText>
              <DaButton
                variant="link"
                size="none"
                type="button"
                onClick={() => {
                  onNavigate("notifications");
                  notificationsMenu.close();
                }}
                className="text-[10px]"
              >
                View all
              </DaButton>
            </div>

            <div className="divide-y divide-border-subtle">
              {NOTIFICATION_PREVIEW.map((item) => (
                <DaButton
                  key={item.id}
                  variant="ghost"
                  size="none"
                  type="button"
                  onClick={() => {
                    onNavigate("notifications");
                    notificationsMenu.close();
                  }}
                  block
                  className="w-full items-start justify-start py-2.5 text-left hover:bg-neutral-50"
                >
                  <DaText tag="p" size="xs" weight="medium" color="primary">
                    {item.title}
                  </DaText>
                  <DaText tag="p" size="2xs" color="tertiary" className="mt-0.5">
                    {item.detail}
                  </DaText>
                  <DaText size="3xs" color="muted" className="mt-1 block">
                    {item.time}
                  </DaText>
                </DaButton>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile / auth CTA */}
      <DaProfileMenu
        currentUser={currentUser}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
        mode={mode}
        workspace={workspace}
      />
    </div>
  );
}

export type { DaAccountMenuProps as AccountMenuProps };
