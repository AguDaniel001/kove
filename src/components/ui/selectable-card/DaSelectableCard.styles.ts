export const selectableCardStyles = [
  "p-4 rounded-2xl border-2 transition-all cursor-pointer",
  "flex items-start gap-4",
].join(" ");

export const selectableCardStateStyles = {
  selected: "border-primary bg-primary-muted/40 shadow-xs",
  idle: "border-border hover:bg-neutral-50",
} as const;
