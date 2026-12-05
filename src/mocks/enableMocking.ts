import { USE_MOCKS } from "../config";

/**
 * Conditionally start the MSW worker. Resolves immediately when mocks are off
 * so production builds never load the mock bundle.
 */
export async function enableMocking(): Promise<void> {
  if (!USE_MOCKS) return;

  const { worker } = await import("./browser");

  await worker.start({
    onUnhandledRequest: "bypass",
    serviceWorker: { url: "/mockServiceWorker.js" },
  });
}
