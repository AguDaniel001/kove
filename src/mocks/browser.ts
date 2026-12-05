import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

/**
 * Browser MSW worker. Started from `enableMocking()` before the app renders
 * when mocks are enabled (`VITE_USE_MOCKS`, defaulting to dev).
 */
export const worker = setupWorker(...handlers);
