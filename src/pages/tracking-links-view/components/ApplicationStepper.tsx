import { Inline, Stack } from "@/layout";

const steps = [
  { label: "Application Submitted", date: "Apr 22, 2025", active: false },
  { label: "Under Review", date: "Apr 23, 2025", active: false },
  { label: "Approved", date: "Apr 24, 2025", active: true },
];

export function ApplicationStepper() {
  return (
    <div className="bg-white rounded-2xl border border-border-card p-6 shadow-xs">
      <Inline justify="between" className="relative max-w-xl mx-auto px-4">
        <div className="absolute left-10 right-10 top-4 h-0.5 bg-track -z-0">
          <div className="h-full bg-primary w-full transition-all duration-500" />
        </div>

        {steps.map((step) => (
          <Stack
            key={step.label}
            gap="none"
            align="center"
            className="text-center z-10"
          >
            <div
              className={`w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shadow-xs ${
                step.active ? "ring-4 ring-primary-muted" : ""
              }`}
            >
              ✓
            </div>
            <span
              className={`text-xs font-semibold mt-2 ${
                step.active ? "text-primary" : "text-text-primary"
              }`}
            >
              {step.label}
            </span>
            <span className="text-[10px] text-neutral-400">{step.date}</span>
          </Stack>
        ))}
      </Inline>
    </div>
  );
}
