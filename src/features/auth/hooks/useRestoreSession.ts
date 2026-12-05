import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { clearAccessToken } from "@/lib/auth-token";
import { authService } from "../services/auth.service";
import type { AuthSession } from "../types";
import { applyAuthSession } from "./session-cache";

interface UseRestoreSessionOptions {
  /** Set false to skip the boot-time refresh attempt. */
  enabled?: boolean;
}

/**
 * Refresh-on-boot: exchange the httpOnly refresh cookie for a fresh access
 * token and seed the current-user cache. Safe to call once in the app shell.
 */
export function useRestoreSession(options: UseRestoreSessionOptions = {}) {
  const { enabled = true } = options;
  const queryClient = useQueryClient();
  const [isRestoring, setIsRestoring] = useState(enabled);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    if (!enabled) {
      setIsRestoring(false);
      return;
    }

    let cancelled = false;

    authService
      .refresh()
      .then((restored) => {
        if (!cancelled) {
          applyAuthSession(queryClient, restored);
          setSession(restored);
        }
      })
      .catch(() => {
        if (!cancelled) clearAccessToken();
      })
      .finally(() => {
        if (!cancelled) setIsRestoring(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, queryClient]);

  return { isRestoring, session };
}
