import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils/utils";
import { gapMap, type SpacingSize } from "./shared";

export interface GridProps<T extends ElementType = "div"> {
  as?: T;
  columns?: number | "auto-fit" | "auto-fill";
  minChildWidth?: string;
  gap?: SpacingSize;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Grid<T extends ElementType = "div">({
  as,
  columns,
  minChildWidth,
  gap = "md",
  className,
  style,
  ref,
  ...props
}: GridProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof GridProps<T>>) {
  const Component = as || "div";

  let gridTemplateColumns = undefined;
  if (columns === "auto-fit" && minChildWidth) {
    gridTemplateColumns = `repeat(auto-fit, minmax(${minChildWidth}, 1fr))`;
  } else if (columns === "auto-fill" && minChildWidth) {
    gridTemplateColumns = `repeat(auto-fill, minmax(${minChildWidth}, 1fr))`;
  } else if (typeof columns === "number") {
    gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  }

  return (
    <Component
      ref={ref as never}
      className={cn("grid", gapMap[gap], className)}
      style={{
        ...style,
        gridTemplateColumns,
      }}
      {...props}
    />
  );
}
