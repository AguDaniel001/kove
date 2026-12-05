/**
 * DaAvatar.tsx
 * ─────────────────────────────────────────────────────────────
 * Profile image with an initials fallback.
 *
 * Usage
 * ─────
 *   <DaAvatar src={user.avatar} name={user.name} />
 *   <DaAvatar name="Guest" size="sm" />
 *   <DaAvatar src={logo} name="Store" size="lg" ring={false} />
 * ─────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import { cn } from "../../../lib/utils/utils";
import type { DaAvatarProps } from "./DaAvatar.types";
import {
  avatarBaseStyles,
  avatarIconSizes,
  avatarRingStyles,
  avatarSizeStyles,
} from "./DaAvatar.styles";
import DaIcon from "../icon/DaIcon";

/** "Ada Nwosu" → "AN", "kove" → "K". */
export function getInitials(name?: string | null): string {
  if (!name) return "";

  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0][0];

  return `${words[0][0]}${words[words.length - 1][0]}`;
}

export function DaAvatar({
  src,
  name,
  size = "sm",
  ring = true,
  className,
}: DaAvatarProps) {
  const [broken, setBroken] = useState(false);
  const initials = getInitials(name);

  // A new image deserves a fresh attempt after a previous one failed.
  useEffect(() => {
    setBroken(false);
  }, [src]);

  const showImage = Boolean(src) && !broken;

  return (
    <span
      className={cn(
        avatarBaseStyles,
        avatarSizeStyles[size],
        ring && avatarRingStyles,
        className,
      )}
      role={showImage ? undefined : "img"}
      aria-label={showImage ? undefined : (name ?? "Avatar")}
    >
      {showImage ? (
        <img
          src={src ?? undefined}
          alt={name ?? ""}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : initials ? (
        <span>{initials}</span>
      ) : (
        <DaIcon name="user" size={avatarIconSizes[size]} />
      )}
    </span>
  );
}

export type { DaAvatarProps, AvatarSize } from "./DaAvatar.types";
