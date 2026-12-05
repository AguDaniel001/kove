const env = import.meta.env;

function readBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === "") return fallback;
  return value === "true" || value === "1";
}

function readNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/**
 * Base URL for the KOVE backend API. Defaults to a same-origin `/api/v1`.
 */
export const API_URL = env.VITE_API_URL || "/api/v1";

/**
 * Request timeout (ms) applied to every Axios call.
 */
export const API_TIMEOUT_MS = readNumber(env.VITE_API_TIMEOUT_MS, 15000);

/**
 * When true, the app routes requests through the MSW mock API.
 *
 * This demo ships without a real backend, so mocks default to ON everywhere
 * (including production/Vercel). Set `VITE_USE_MOCKS=false` to talk to a real
 * backend at `VITE_API_URL` instead.
 */
export const USE_MOCKS = readBoolean(env.VITE_USE_MOCKS, true);

/**
 * Temporary feature switches.
 *
 * AUTH_GATES_ENABLED = false pauses every login/registration wall so all
 * screens can be reviewed freely. Set it back to `true` to restore the
 * original "sign in first" behaviour.
 */
export const AUTH_GATES_ENABLED = false;

