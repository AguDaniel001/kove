import { Grid, Inline } from "@/layout";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils/utils";
import { DaButton, DaIcon, DaIconTile } from "../ui";
import type { DaMetricCardProps } from "./DaMetricCard.types";

export function DaMetricCard({
  label,
  value,
  icon,
  iconClassName = "bg-primary-muted text-primary",
  footerLeft,
  footerRight,
  footerLeftClassName = "text-neutral-600",
  footerRightClassName = "text-primary",
  highlighted = false,
  onClick,
  className,
}: DaMetricCardProps) {
  const content = (
    <>
      <Inline
        justify="between"
        gap="none"
        className="text-xs font-medium text-neutral-500 group-hover:text-primary"
      >
        <span>{label}</span>
        <DaIconTile
          size="sm"
          className={cn(iconClassName, "transition-transform group-hover:scale-110")}
        >
          <DaIcon name={icon} size={14} />
        </DaIconTile>
      </Inline>

      <div className="mt-2 text-2xl font-bold text-text-primary tabular-nums">
        {value}
      </div>

      <Inline
        justify="between"
        gap="none"
        className="mt-1 text-[11px] font-medium"
      >
        <span className={footerLeftClassName}>{footerLeft}</span>
        <span
          className={cn(
            "flex items-center gap-0.5 text-[10px] font-semibold transition-opacity",
            footerRightClassName,
          )}
        >
          <span>{footerRight}</span>
          {onClick && <DaIcon name="chevron-right" size={12} />}
        </span>
      </Inline>
    </>
  );
  const cardClassName = cn(
    "group rounded-2xl border p-5 text-left transition-all",
    highlighted
      ? "border-primary bg-surface shadow-md ring-1 ring-primary/20"
      : "border-border-card bg-surface shadow-xs",
    className,
  );

  if (!onClick) {
    return <div className={cardClassName}>{content}</div>;
  }

  return (
    <DaButton
      variant="ghost"
      size="none"
      fullWidth
      block
      type="button"
      onClick={onClick}
      className={cn(
        cardClassName,
        "cursor-pointer hover:bg-surface hover:border-neutral-400 hover:shadow-md active:scale-[0.99]",
      )}
    >
      {content}
    </DaButton>
  );
}

export function DaMetricGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Grid className={cn("grid-cols-1 sm:grid-cols-2 lg:grid-cols-4", className)} gap="md">
      {children}
    </Grid>
  );
}

export type { DaMetricCardProps } from "./DaMetricCard.types";
