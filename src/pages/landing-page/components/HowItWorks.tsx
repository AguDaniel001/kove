import { Grid, Section, Stack } from "@/layout";
import { DaText } from "../../../components/ui";

const steps = [
  {
    badge: "01. Creators",
    title: "Upload and price products",
    description: "Upload your files and choose a 10–25% commission.",
  },
  {
    badge: "02. Affiliates",
    title: "Get a tracking link",
    description: "Approved affiliates receive a link and promo kit.",
  },
  {
    badge: "03. Payouts",
    title: "Get paid",
    description: "Commissions split automatically, with 7-day refund clearing.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      container="wide"
      padding="none"
      className="py-20 lg:px-8"
    >
      <Stack
        gap="md"
        className="gap-3 text-center max-w-2xl mx-auto mb-16"
      >
        <DaText variant="sectionTitle" className="text-3xl">
          How KOVE works
        </DaText>
        <DaText variant="body" className="text-sm">
          Referral links track every sale.
        </DaText>
      </Stack>

      <Grid gap="xl" className="grid-cols-1 md:grid-cols-3">
        {steps.map((step) => (
          <Stack
            key={step.badge}
            gap="md"
            className="gap-3 bg-white p-6 rounded-2xl border border-border-card shadow-xs"
          >
            <span className="text-xs font-mono font-bold text-primary bg-primary-muted px-2.5 py-1 rounded-md">
              {step.badge}
            </span>
            <DaText variant="itemTitleLg" tag="h3">
              {step.title}
            </DaText>
            <DaText variant="bodyRelaxed">
              {step.description}
            </DaText>
          </Stack>
        ))}
      </Grid>
    </Section>
  );
}
