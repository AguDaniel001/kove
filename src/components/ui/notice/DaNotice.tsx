/**
 * DaNotice.tsx
 * ─────────────────────────────────────────────────────────────
 * Soft informational panel with a tinted icon and title.
 *
 *   md → p-3.5 · 12px title · 11px body   (onboarding)
 *   sm → p-3   · 11px title · 10px body   (login OTP)
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaNoticeProps } from "./DaNotice.types";
import DaIcon from "../icon/DaIcon";
import { DaIconTile } from "../icon-tile/DaIconTile";
import DaText from "../typography/DaText";

export function DaNotice({
  icon,
  title,
  size = "md",
  className,
  children,
}: DaNoticeProps) {
  const compact = size === "sm";

  return (
    <div
      className={cn(
        "bg-notice border border-border flex items-start",
        compact ? "rounded-xl p-3 gap-2.5" : "rounded-xl p-3.5 gap-3",
        className,
      )}
    >
      <DaIconTile
        size="sm"
        tone="emerald"
        className={cn("mt-0.5", compact && "p-1 rounded")}
      >
        <DaIcon name={icon} size={compact ? 14 : 16} />
      </DaIconTile>

      <div className={compact ? "space-y-0.5" : "space-y-1"}>
        {compact ? (
          <>
            <DaText tag="p" size="2xs" weight="semibold" color="strong">
              {title}
            </DaText>
            <DaText tag="p" size="3xs" color="tertiary" leading="relaxed">
              {children}
            </DaText>
          </>
        ) : (
          <>
            <DaText variant="bodyStrong" tag="p">
              {title}
            </DaText>
            <DaText variant="bodySm" tag="p">
              {children}
            </DaText>
          </>
        )}
      </div>
    </div>
  );
}

export type { DaNoticeProps } from "./DaNotice.types";
