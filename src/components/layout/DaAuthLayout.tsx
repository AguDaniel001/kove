/**
 * DaAuthLayout.tsx
 * ─────────────────────────────────────────────────────────────
 * Standalone auth page chrome: content column only.
 * ─────────────────────────────────────────────────────────────
 */

import { Container, Stack } from "@/layout";
import { cn } from "../../lib/utils/utils";
import type { DaAuthLayoutProps } from "./DaAuthLayout.types";

export function DaAuthLayout({
  contentClassName,
  children,
}: DaAuthLayoutProps) {
  return (
    <Stack className="min-h-screen bg-canvas text-text-primary">
      <Container
        as="main"
        className={cn(
          "flex-1 px-4 sm:px-6 py-10",
          contentClassName ?? "max-w-xl",
        )}
      >
        {children}
      </Container>
    </Stack>
  );
}

export type { DaAuthLayoutProps } from "./DaAuthLayout.types";
