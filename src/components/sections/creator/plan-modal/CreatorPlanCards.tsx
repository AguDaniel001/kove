import { Grid, Inline, Stack } from "@/layout";
import { DaButton, DaIcon } from "../../../ui";
import type { CreatorPlanModalProps } from "../creator.types";

export function CreatorPlanCards({ activePlan, subscribingPro, onSelectPlan }: CreatorPlanModalProps) {
  return (
    <Grid gap="md" className="grid-cols-1 sm:grid-cols-2">
      <Stack gap="md" justify="between" className={`p-5 rounded-2xl border ${activePlan === "free" ? "border-primary bg-surface ring-2 ring-primary/20 shadow-xs" : "border-border bg-notice"}`}>
        <Stack gap="md" className="gap-3">
          <Inline justify="between" gap="none">
            <span className="font-bold text-sm text-text-primary">Free Plan</span>
            {activePlan === "free" && <span className="text-[10px] bg-neutral-200 text-neutral-800 font-bold px-2 py-0.5 rounded-full">Current</span>}
          </Inline>
          <div className="text-xl font-extrabold text-text-primary">₦0 <span className="text-xs font-normal text-neutral-400">/ forever</span></div>
          <Stack as="ul" gap="sm" className="text-xs text-neutral-600 pt-1">
            {["Max 30 min video upload", "Max 15 min music album upload", "50 Affiliates automatically assigned", "Minimum 20% affiliate percentage (locked)", "Essential creator tools only"].map((feature) => (
              <Inline as="li" align="start" gap="sm" key={feature}>
                <DaIcon name="check" size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </Inline>
            ))}
          </Stack>
        </Stack>
        <DaButton variant="secondary" type="button" onClick={() => onSelectPlan("free")} fullWidth size="sm" className="rounded-xl">
          {activePlan === "free" ? "Active Plan" : "Downgrade to Free"}
        </DaButton>
      </Stack>

      <Stack gap="md" justify="between" className={`p-5 rounded-2xl border ${activePlan === "pro" ? "border-amber-400 bg-gradient-to-br from-white to-amber-50/50 ring-2 ring-amber-300 shadow-md" : "border-amber-300 bg-gradient-to-br from-white to-amber-50/20"}`}>
        <Stack gap="md" className="gap-3">
          <Inline justify="between" gap="none">
            <Inline gap="md" className="gap-1.5"><DaIcon name="sparkles" size={14} className="text-amber-500" /><span className="font-bold text-sm text-text-primary">Pro Creator Plan</span></Inline>
            {activePlan === "pro" && <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300">Active</span>}
          </Inline>
          <div className="text-xl font-extrabold text-text-primary">₦6,000 <span className="text-xs font-normal text-neutral-500">/ month</span></div>
          <Stack as="ul" gap="sm" className="text-xs text-neutral-700 pt-1">
            {["Unlimited video duration", "Unlimited album duration", "Minimum affiliate percentage 15%", "Select minimum 3 affiliates", "Full tool suite and telemetry"].map((feature) => (
              <Inline as="li" align="start" gap="sm" key={feature}><DaIcon name="check" size={14} className="text-primary shrink-0 mt-0.5" /><span>{feature}</span></Inline>
            ))}
          </Stack>
        </Stack>
        <DaButton variant="brand" type="button" onClick={() => onSelectPlan("pro")} disabled={subscribingPro || activePlan === "pro"} fullWidth size="sm" className="rounded-xl">
          {subscribingPro ? "Processing ₦6,000 Payment..." : activePlan === "pro" ? "Pro Plan Active" : "Subscribe for ₦6,000 / month"}
        </DaButton>
      </Stack>
    </Grid>
  );
}
