import { useEffect, useState } from "react";

/**
 * useDebouncedValue
 * ─────────────────────────────────────────────────────────────
 * Delays propagating a rapidly changing value (e.g. search
 * input) until the user pauses typing.
 */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
