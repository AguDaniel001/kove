/**
 * DaModal.tsx
 * ─────────────────────────────────────────────────────────────
 * Centered dialog with a dimmed backdrop, built-in close button,
 * Escape-to-close, and background scroll lock.
 *
 * Usage
 * ─────
 *   <DaModal open={isOpen} onClose={close} labelledBy="modal-title">
 *     <h2 id="modal-title">Title</h2>
 *     …
 *   </DaModal>
 * ─────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { cn } from "../../../lib/utils/utils";
import {
  modalCloseStyles,
  modalOverlayStyles,
  modalPanelStyles,
  modalSizeStyles,
} from "./DaModal.styles";
import type { DaModalProps } from "./DaModal.types";
import DaIcon from "../icon/DaIcon";

export function DaModal({
  open,
  onClose,
  labelledBy,
  ariaLabel,
  size = "md",
  showClose = true,
  closeLabel = "Close dialog",
  overlayClassName,
  className,
  children,
}: DaModalProps) {
  React.useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Let inner widgets (e.g. DaSelect) consume Escape first.
      if (event.key !== "Escape" || event.defaultPrevented) return;
      onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={cn(modalOverlayStyles, overlayClassName)}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : ariaLabel}
        className={cn(modalPanelStyles, modalSizeStyles[size], className)}
      >
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className={modalCloseStyles}
          >
            <DaIcon name="close" size={20} />
          </button>
        )}

        {children}
      </div>
    </div>
  );
}

export type { DaModalProps, ModalSize } from "./DaModal.types";
