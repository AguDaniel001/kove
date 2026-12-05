import type { AuthUser, Product, ViewMode } from "../../../types";
import { DaAccountMenu } from "../../../components/composite";
import { Container, Inline } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

interface ProductTopBarProps {
  product: Product;
  currentUser: AuthUser | null;
  workspace: "creator" | "affiliate";
  onNavigate: (view: ViewMode) => void;
  onSignOut: () => void;
}

export function ProductTopBar({
  product,
  currentUser,
  workspace,
  onNavigate,
  onSignOut,
}: ProductTopBarProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-border-soft bg-white px-4 sm:px-6 py-3 md:flex md:h-16 md:items-center md:py-0">
      <Container size="default">
        <Inline justify="between" gap="md" className="w-full gap-3">
          <DaButton
            variant="ghost"
            size="none"
            prefixIcon="arrow-left"
            onClick={() => onNavigate("marketplace")}
            className="min-w-0 gap-1.5 text-xs font-medium text-neutral-600"
          >
            <span className="truncate">Back to Marketplace</span>
          </DaButton>

          <Inline gap="md" className="gap-3 shrink-0">
            <Inline gap="sm" className="hidden sm:flex">
              <DaText variant="metaSm" tag="span">
                Creator:
              </DaText>
              <DaText variant="metaStrong" tag="span" className="font-medium">
                {product.creatorName} ({product.creatorHandle})
              </DaText>
            </Inline>

            <DaAccountMenu
              currentUser={currentUser}
              onNavigate={onNavigate}
              onSignOut={onSignOut}
              mode="app"
              workspace={workspace}
            />
          </Inline>
        </Inline>
      </Container>
    </div>
  );
}
