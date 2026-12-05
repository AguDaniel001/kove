import { useState } from "react";
import type { AuthUser, AppNotification, ViewMode } from "../../types";
import { DaButton, DaIcon, DaText } from "../../components/ui";
import { DaEmptyState } from "../../components/composite";
import { Container, Inline, Stack } from "@/layout";
import { NotificationsHeader } from "./components/NotificationsHeader";
import { NotificationRow } from "./components/NotificationRow";

interface NotificationsViewProps {
  currentUser: AuthUser | null;
  workspace: "creator" | "affiliate";
  notifications: AppNotification[];
  onOpenNotification: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
}

export function NotificationsView({
  currentUser,
  workspace,
  notifications,
  onOpenNotification,
  onMarkAllRead,
  onNavigate,
  onSignOut,
}: NotificationsViewProps) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    () => notifications.find((item) => item.unread)?.id ?? null,
  );

  const unreadCount = notifications.filter((item) => item.unread).length;
  const visibleNotifications =
    filter === "unread"
      ? notifications.filter((item) => item.unread)
      : notifications;

  const handleOpenNotification = (id: string) => {
    setExpandedId((previous) => (previous === id ? null : id));
    onOpenNotification(id);
  };

  return (
    <div className="flex-1 bg-canvas min-h-full text-text-primary">
      <NotificationsHeader
        currentUser={currentUser}
        workspace={workspace}
        unreadCount={unreadCount}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />

      <Container className="max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        <Stack
          gap="md"
          className="mb-5 rounded-2xl border border-border-card bg-surface p-4 sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div>
            <DaText variant="bodyStrong" className="text-text-primary">
              {unreadCount > 0
                ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                : "You're all caught up"}
            </DaText>
            <DaText variant="bodySmall" className="mt-0.5 text-text-tertiary">
              Commissions, applications, payouts, and account alerts.
            </DaText>
          </div>

          <Inline gap="sm">
          <Inline gap="none" className="rounded-lg bg-surface-subtle p-1">
              {(["all", "unread"] as const).map((value) => (
                <DaButton
                  key={value}
                  onClick={() => setFilter(value)}
                  variant={filter === value ? "tabActive" : "tab"}
                  size="xs"
                  className="flex-1 rounded-md px-2.5 py-1.5 capitalize"
                >
                  {value}
                </DaButton>
              ))}
            </Inline>

            <DaButton
              size="sm"
              variant="secondary"
              disabled={unreadCount === 0}
              onClick={onMarkAllRead}
            >
              Mark all read
            </DaButton>
          </Inline>
        </Stack>

        <div className="overflow-hidden rounded-3xl border border-border-card bg-surface shadow-xs">
          {visibleNotifications.length === 0 ? (
            <DaEmptyState
              icon="bell"
              title="No unread notifications"
              description="New commissions, approvals, and account alerts will appear here."
              className="border-0 bg-transparent px-6 py-16"
              iconClassName="rounded-full bg-primary-muted text-primary"
            />
          ) : (
            <div className="divide-y divide-border-soft">
              {visibleNotifications.map((item) => (
                <NotificationRow
                  key={item.id}
                  item={item}
                  expanded={expandedId === item.id}
                  onToggle={handleOpenNotification}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

export type { NotificationsViewProps };
