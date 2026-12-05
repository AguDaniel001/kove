import { useState, useEffect, useRef } from "react";

/**
 * useDropdown
 * ─────────────────────────────────────────────────────────────
 * Minimal open/close state plus a click-outside ref for
 * popover-style components (select menus, menus).
 * ─────────────────────────────────────────────────────────────
 */
export function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return { ref, open, toggle, close };
}
