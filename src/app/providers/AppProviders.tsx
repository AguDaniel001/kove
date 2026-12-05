import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";
import { DaToastViewport } from "../../components/composite/DaToastViewport";

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * App-wide providers. Wrap the root once in `main.tsx`.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <DaToastViewport />
    </QueryClientProvider>
  );
}
