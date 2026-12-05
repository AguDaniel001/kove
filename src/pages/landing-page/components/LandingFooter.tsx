import type { ViewMode } from "../../../types";
import { Inline, Section, Stack } from "@/layout";
import { DaButton, DaText } from "../../../components/ui";

const footerLinks: { label: string; view: ViewMode }[] = [
  { label: "Marketplace", view: "marketplace" },
  { label: "Creator Studio", view: "creator-studio" },
  { label: "Affiliate Hub", view: "affiliate-dashboard" },
  { label: "Buyer Library", view: "library" },
];

export function LandingFooter({
  onNavigate,
}: {
  onNavigate: (view: ViewMode) => void;
}) {
  return (
    <Section
      as="footer"
      container="wide"
      padding="none"
      className="bg-white border-t border-border-soft py-12 lg:px-8"
    >
      <Stack gap="lg" className="sm:flex-row items-center justify-between">
        <Inline gap="sm">
          <DaText
            variant="cardTitle"
            tag="span"
            className="text-lg tracking-tight"
          >
            KOVE
          </DaText>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <DaText
            variant="bodyMuted"
            tag="span"
            className="ml-2 text-xs"
          >
            © 2026 KOVE.
          </DaText>
        </Inline>

        <Inline gap="lg" className="text-xs text-neutral-600">
          {footerLinks.map((link) => (
            <DaButton
              key={link.view}
              variant="ghost"
              size="none"
              onClick={() => onNavigate(link.view)}
              className="text-xs font-normal text-neutral-600 hover:text-text-primary"
            >
              {link.label}
            </DaButton>
          ))}
        </Inline>
      </Stack>
    </Section>
  );
}
