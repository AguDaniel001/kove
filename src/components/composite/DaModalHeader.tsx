import { cn } from "../../lib/utils/utils";
import { Inline } from "@/layout";
import { DaButton, DaIcon, DaText } from "../ui";
import type { DaModalHeaderProps, DaModalHeaderTone } from "./DaModalHeader.types";

const iconToneStyles: Record<DaModalHeaderTone, string> = {
  brand: "border-primary/30 bg-primary/20 text-primary",
  amber: "border-amber-400/30 bg-amber-400/20 text-amber-400",
  emerald: "border-emerald-500/30 bg-emerald-500/20 text-emerald-400",
  neutral: "border-border bg-neutral-100 text-neutral-600",
};

export function DaModalHeader({
  eyebrow,
  title,
  titleId,
  description,
  icon,
  iconNode,
  tone = "brand",
  variant = "light",
  onClose,
  closeLabel = "Close dialog",
  closeTitle,
  className,
}: DaModalHeaderProps) {
  const isDark = variant === "dark";

  return (
    <Inline
      justify="between"
      gap="none"
      className={cn(
        "px-6 py-5",
        isDark ? "bg-cta text-white" : "border-b border-border-soft",
        className,
      )}
    >
      <Inline gap="md" className="min-w-0 gap-3">
        {(icon || iconNode) && (
          <Inline
            justify="center"
            gap="none"
            className={cn(
              "h-10 w-10 rounded-xl border",
              iconToneStyles[tone],
            )}
          >
            {iconNode ?? (icon ? <DaIcon name={icon} size={20} /> : null)}
          </Inline>
        )}

        <div className="min-w-0">
          {eyebrow && (
            <DaText
              variant="overline"
              tag="div"
              className={cn(
                "rounded border px-2 py-0.5",
                isDark
                  ? "border-white/10 bg-black/20 text-amber-400"
                  : "border-border bg-notice text-neutral-600",
              )}
            >
              {eyebrow}
            </DaText>
          )}
          <DaText
            tag="h2"
            variant="itemTitleLg"
            id={titleId}
            className={cn("mt-0.5", isDark ? "text-white" : "text-text-primary")}
          >
            {title}
          </DaText>
          {description && (
            <DaText
              variant="bodySmall"
              tag="div"
              className={cn("mt-0.5", isDark ? "text-white/70" : "text-neutral-500")}
            >
              {description}
            </DaText>
          )}
        </div>
      </Inline>

      {onClose && (
        <DaButton
          variant={isDark ? "muted" : "ghost"}
          size="none"
          iconOnly
          icon="close"
          label={closeLabel}
          title={closeTitle}
          onClick={onClose}
          className={cn(
            "p-2",
            isDark
              ? "rounded-lg bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
              : "rounded-lg text-neutral-400 hover:text-neutral-700",
          )}
        />
      )}
    </Inline>
  );
}

export type { DaModalHeaderProps, DaModalHeaderTone } from "./DaModalHeader.types";
