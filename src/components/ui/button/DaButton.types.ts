/**
 * DaButton.types.ts
 * ─────────────────────────────────────────────────────────────
 * Types for the DaButton component.
 * ─────────────────────────────────────────────────────────────
 */

import type React from "react";
import type { ButtonSize, ButtonVariant } from "./DaButton.styles";
import type { DaIconName } from "../icon/DaIcon.registry";

export type { ButtonSize, ButtonVariant };

type BaseButtonProps = {
  href?: string;
  target?: string;
  rel?: string;

  type?: "button" | "submit" | "reset";
  size?: ButtonSize;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  block?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  title?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
};

/** Standard button with optional leading / trailing icons. */
export type TextButtonProps = BaseButtonProps & {
  iconOnly?: false | undefined;
  prefixIcon?: DaIconName;
  suffixIcon?: DaIconName;
  children: React.ReactNode;
  icon?: never;
  label?: never;
};

/** Icon-only button — `label` is required for screen readers. */
export type IconOnlyButtonProps = BaseButtonProps & {
  iconOnly: true;
  icon: DaIconName;
  label: string;
  children?: never;
  prefixIcon?: never;
  suffixIcon?: never;
};

export type DaButtonProps = TextButtonProps | IconOnlyButtonProps;
