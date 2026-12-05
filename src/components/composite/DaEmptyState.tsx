import { Inline, Stack } from "@/layout";
import { cn } from "../../lib/utils/utils";
import { DaButton, DaIcon, DaText } from "../ui";
import type { DaEmptyStateProps } from "./DaEmptyState.types";

export function DaEmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  size = "md",
  className,
  iconClassName,
}: DaEmptyStateProps) {
  return (
    <Stack
      gap="md"
      align="center"
      className={cn(
        "rounded-2xl border border-border-card bg-white text-center",
        size === "sm" ? "p-8" : "p-12",
        className,
      )}
    >
      <Inline
        justify="center"
        gap="none"
        className={cn(
          "h-12 w-12 rounded-full bg-neutral-100 text-neutral-400",
          iconClassName,
        )}
      >
        <DaIcon name={icon} size={24} />
      </Inline>
      <DaText variant="itemTitle" tag="h3" className="text-text-primary">
        {title}
      </DaText>
      <DaText
        variant="bodySmall"
        className="mx-auto max-w-sm text-text-tertiary"
      >
        {description}
      </DaText>
      {actionLabel && onAction && (
        <DaButton size="sm" onClick={onAction} className="rounded-xl px-4 py-2">
          {actionLabel}
        </DaButton>
      )}
    </Stack>
  );
}

export type { DaEmptyStateProps } from "./DaEmptyState.types";
