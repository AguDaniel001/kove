import type {
  AppNotification,
  NotificationCategory,
} from "../../../types";
import { DaButton, DaIcon, DaText } from "../../../components/ui";
import type { DaIconName } from "../../../components/ui";
import { Cluster, Inline, Stack } from "@/layout";

const categoryMeta: Record<
  NotificationCategory,
  { icon: DaIconName; label: string; className: string }
> = {
  commission: {
    icon: "dollar-sign",
    label: "Commission",
    className: "bg-emerald-50 text-emerald-700",
  },
  application: {
    icon: "users",
    label: "Application",
    className: "bg-sky-50 text-sky-700",
  },
  payout: {
    icon: "wallet",
    label: "Payout",
    className: "bg-amber-50 text-amber-700",
  },
  product: {
    icon: "package",
    label: "Product",
    className: "bg-violet-50 text-violet-700",
  },
  security: {
    icon: "shield-check",
    label: "Security",
    className: "bg-rose-50 text-rose-700",
  },
  system: {
    icon: "bell",
    label: "System",
    className: "bg-neutral-100 text-neutral-600",
  },
};

interface NotificationRowProps {
  item: AppNotification;
  expanded: boolean;
  onToggle: (id: string) => void;
}

export function NotificationRow({
  item,
  expanded,
  onToggle,
}: NotificationRowProps) {
  const meta = categoryMeta[item.category];

  return (
    <div>
      <DaButton
        variant="ghost"
        size="none"
        onClick={() => onToggle(item.id)}
        aria-expanded={expanded}
        className="w-full items-start gap-3 rounded-none px-4 py-4 text-left hover:bg-notice/70 sm:px-5"
      >
        <span
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.className}`}
        >
          <DaIcon name={meta.icon} size={17} />
        </span>

        <div className="min-w-0 flex-1">
          <Inline align="start" justify="between" gap="md" className="gap-3">
            <div className="min-w-0">
              <Cluster gap="sm" className="gap-1.5">
                <DaText
                  variant="bodySmall"
                  tag="span"
                  className={`truncate text-sm ${
                    item.unread
                      ? "font-bold text-text-primary"
                      : "font-semibold text-text-secondary"
                  }`}
                >
                  {item.title}
                </DaText>
                {item.unread && (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-label="Unread"
                  />
                )}
              </Cluster>
              <DaText variant="bodySmall" className="mt-1 leading-relaxed text-text-tertiary">
                {item.detail}
              </DaText>
            </div>

            <Stack gap="xs" align="end" className="shrink-0">
              <span className="text-[10px] font-medium text-text-muted">
                {item.time}
              </span>
              <DaIcon
                name="chevron-down"
                size={13}
                className={`text-neutral-400 transition-transform ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </Stack>
          </Inline>

          <Inline gap="sm" className="mt-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              {meta.label}
            </span>
          </Inline>
        </div>
      </DaButton>

      {expanded && (
        <div className="border-t border-border-soft bg-notice/50 px-4 pb-4 pt-3 sm:px-5 sm:pl-[68px]">
          <DaText variant="bodySm" tag="p" color="secondary">
            {item.body}
          </DaText>
        </div>
      )}
    </div>
  );
}
