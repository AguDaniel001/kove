/**
 * DaAvatar.types.ts
 * ─────────────────────────────────────────────────────────────
 * Types for the DaAvatar primitive.
 * ─────────────────────────────────────────────────────────────
 */

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface DaAvatarProps {
  /** Image URL. Falls back to initials when missing or broken. */
  src?: string | null;
  /** Person or workspace name — used for alt text and initials. */
  name?: string | null;
  size?: AvatarSize;
  /** Hairline border around the avatar. Defaults to true. */
  ring?: boolean;
  className?: string;
}
