/**
 * DaInput.tsx
 * ─────────────────────────────────────────────────────────────
 * Single-line text input built on DaInputBase.
 *
 * Usage
 * ─────
 *   <DaInput label="Full name" prefixIcon="user" placeholder="e.g. Tayo" />
 *   <DaInput label="Password" type="password" prefixIcon="lock" />
 *   <DaInput variant="plain" label="Account number" />
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import { DaInputBase } from "./DaInputBase";
import { sizeStyles } from "./DaInput.styles";
import type { BaseDaInputProps } from "./DaInput.types";
import DaIcon from "../icon/DaIcon";

export type DaInputProps = BaseDaInputProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "size" | "prefix"
  > & {
    type?: "text" | "email" | "password" | "number" | "search" | "tel" | "url";
  };

export const DaInput = React.forwardRef<HTMLInputElement, DaInputProps>(
  (
    {
      type = "text",
      prefixIcon,
      suffixIcon,
      variant = "filled",
      size = "md",
      status,
      label,
      labelAlign,
      helperText,
      error,
      success,
      warning,
      containerClassName,
      inputClassName,
      className,
      disabled,
      required,
      readOnly,
      id,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const fallbackId = React.useId();
    const resolvedId = id ?? fallbackId;

    const isPassword = type === "password";
    const resolvedType = isPassword && showPassword ? "text" : type;
    const iconSize = sizeStyles[size].icon;

    const renderIcon = (icon: React.ReactNode | string | undefined) =>
      typeof icon === "string" ? <DaIcon name={icon} size={iconSize} /> : icon;

    return (
      <DaInputBase
        label={label}
        labelAlign={labelAlign}
        helperText={helperText}
        error={error}
        success={success}
        warning={warning}
        variant={variant}
        size={size}
        status={status}
        containerClassName={containerClassName}
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        id={resolvedId}
      >
        {prefixIcon && (
          <span
            aria-hidden="true"
            className="shrink-0 flex items-center text-text-muted"
          >
            {renderIcon(prefixIcon)}
          </span>
        )}

        <input
          ref={ref}
          id={resolvedId}
          type={resolvedType}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          aria-invalid={!!error}
          className={cn(
            "flex-1 min-w-0 bg-transparent outline-none",
            "text-text-primary placeholder:text-text-muted",
            "disabled:cursor-not-allowed read-only:cursor-default",
            sizeStyles[size].native,
            inputClassName,
            className,
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="shrink-0 flex items-center text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
          >
            <DaIcon name={showPassword ? "eye-off" : "eye"} size={iconSize} />
          </button>
        )}

        {!isPassword && suffixIcon && (
          <span
            aria-hidden="true"
            className="shrink-0 flex items-center text-text-muted"
          >
            {renderIcon(suffixIcon)}
          </span>
        )}
      </DaInputBase>
    );
  },
);

DaInput.displayName = "DaInput";
