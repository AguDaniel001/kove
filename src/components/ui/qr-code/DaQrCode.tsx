/**
 * DaQrCode.tsx
 * ─────────────────────────────────────────────────────────────
 * QR frame used by phone-verification and two-factor panels.
 * ─────────────────────────────────────────────────────────────
 */

import { cn } from "../../../lib/utils/utils";
import type { DaQrCodeProps } from "./DaQrCode.types";

export function DaQrCode({
  value,
  alt,
  size = 160,
  className,
}: DaQrCodeProps) {
  return (
    <img
      src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}`}
      alt={alt}
      className={cn(
        "w-36 h-36 rounded-lg border border-neutral-200 p-1 bg-surface shadow-2xs",
        className,
      )}
    />
  );
}

export type { DaQrCodeProps } from "./DaQrCode.types";
