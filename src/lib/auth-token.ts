/**
 * In-memory access-token holder plus a session-expiry event.
 *
 * The refresh token (if any) lives in an httpOnly cookie managed by the
 * backend, so it is never readable from JS. This module stores only the
 * short-lived access token in memory — never in localStorage.
 */

export const SESSION_EXPIRED_EVENT = "kove:session-expired";

let accessToken: string | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
}

export function clearAccessToken(): void {
  accessToken = null;
}

/** Notify listeners (e.g. the app shell) that the session is no longer valid. */
export function emitSessionExpired(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
  }
}

/** Subscribe to session-expiry events. Returns an unsubscribe function. */
export function onSessionExpired(handler: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  window.addEventListener(SESSION_EXPIRED_EVENT, handler);
  return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handler);
}
