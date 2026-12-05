import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils/utils";
import {
  alignMap,
  gapMap,
  justifyMap,
  type Align,
  type Justify,
  type SpacingSize,
} from "./shared";

export interface InlineProps<T extends ElementType = "div"> {
  as?: T;
  gap?: SpacingSize;
  align?: Align;
  justify?: Justify;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Inline<T extends ElementType = "div">({
  as,
  gap = "md",
  align = "center",
  justify,
  className,
  ref,
  ...props
}: InlineProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof InlineProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref as never}
      className={cn(
        "flex flex-row",
        gapMap[gap],
        align && alignMap[align],
        justify && justifyMap[justify],
        className
      )}
      {...props}
    />
  );
}
