export const stepperStyles = {
  root: "flex items-center justify-between max-w-md mx-auto relative px-2",
  track: "absolute left-6 right-6 top-3.5 h-0.5 bg-track -z-0",
  progress: "h-full bg-primary transition-all duration-300",
  nodeBase:
    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
  node: {
    done: "bg-primary text-white shadow-xs",
    active: "bg-cta text-white ring-4 ring-primary-muted",
    idle: "bg-step-idle text-text-muted",
  },
  labelBase: "text-[10px] mt-1.5 font-medium",
  label: {
    reached: "text-text-primary font-semibold",
    idle: "text-text-muted",
  },
} as const;
