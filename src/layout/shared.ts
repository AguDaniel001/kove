export type SpacingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "none";
export type SectionPadding = "sm" | "md" | "lg" | "xl" | "none";
export type ContainerSize =
  | "content"
  | "narrow"
  | "default"
  | "wide"
  | "full"
  | "none";

export type Align = "start" | "end" | "center" | "baseline" | "stretch";
export type Justify = "start" | "end" | "center" | "between" | "around" | "evenly";

export const gapMap: Record<SpacingSize, string> = {
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
  "2xl": "gap-12",
  none: "gap-0",
};

export const alignMap: Record<Align, string> = {
  start: "items-start",
  end: "items-end",
  center: "items-center",
  baseline: "items-baseline",
  stretch: "items-stretch",
};

export const justifyMap: Record<Justify, string> = {
  start: "justify-start",
  end: "justify-end",
  center: "justify-center",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};
