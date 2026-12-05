/**
 * DaButton.tsx
 * ─────────────────────────────────────────────────────────────
 * Design-system button.
 *
 * Usage
 * ─────
 *   <DaButton size="lg" fullWidth>Continue</DaButton>
 *   <DaButton variant="secondary" size="md">Back</DaButton>
 *   <DaButton variant="link">Sign in</DaButton>
 *   <DaButton href="https://wa.me/..." variant="channel">WhatsApp</DaButton>
 *   <DaButton loading>Saving…</DaButton>
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import {
  baseStyles,
  iconOnlySizeStyles,
  iconSizeMap,
  sizeStyles,
  stateStyles,
  variantStyles,
} from "./DaButton.styles";
import type { DaButtonProps } from "./DaButton.types";
import DaIcon from "../icon/DaIcon";

export type { DaButtonProps } from "./DaButton.types";
export type { ButtonSize, ButtonVariant } from "./DaButton.styles";

export function DaButton({
  href,
  target,
  rel,
  type = "button",
  size = "md",
  variant = "primary",
  fullWidth = false,
  block = false,
  disabled = false,
  loading = false,
  className,
  title,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  onClick,
  ...rest
}: DaButtonProps) {
  const isDisabled = disabled || loading;
  const px = iconSizeMap[size];

  let content: React.ReactNode;

  if (rest.iconOnly) {
    content = loading ? (
      <DaIcon name="loader" size={px} className="animate-spin shrink-0" />
    ) : (
      <DaIcon name={rest.icon} size={px} label={rest.label} />
    );
  } else {
    const { prefixIcon, suffixIcon, children } = rest;
    content = (
      <>
        {loading ? (
          <DaIcon name="loader" size={px} className="animate-spin shrink-0" />
        ) : (
          prefixIcon && <DaIcon name={prefixIcon} size={px} />
        )}
        {children}
        {!loading && suffixIcon && <DaIcon name={suffixIcon} size={px} />}
      </>
    );
  }

  const classes = cn(
    baseStyles,
    rest.iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size],
    variantStyles[variant],
    fullWidth && "w-full",
    block && "flex flex-col items-stretch justify-start whitespace-normal leading-normal text-left",
    isDisabled && stateStyles.disabled,
    loading && !disabled && stateStyles.loading,
    className,
  );

  const resolvedLabel = rest.iconOnly ? rest.label : ariaLabel;

  if (href && !isDisabled) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        title={title}
        aria-label={resolvedLabel}
        className={classes}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      title={title}
      aria-label={resolvedLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
    >
      {content}
    </button>
  );
}

export default DaButton;
