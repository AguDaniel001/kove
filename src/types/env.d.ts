/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL for the KOVE backend API (e.g. `/api/v1`). */
  readonly VITE_API_URL?: string;
  /** "true" to route requests through the MSW mock API. */
  readonly VITE_USE_MOCKS?: string;
  /** Request timeout in milliseconds. */
  readonly VITE_API_TIMEOUT_MS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
