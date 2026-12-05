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

export interface StackProps<T extends ElementType = "div"> {
  as?: T;
  gap?: SpacingSize;
  align?: Align;
  justify?: Justify;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Stack<T extends ElementType = "div">({
  as,
  gap = "md",
  align,
  justify,
  className,
  ref,
  ...props
}: StackProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof StackProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref as never}
      className={cn(
        "flex flex-col",
        gapMap[gap],
        align && alignMap[align],
        justify && justifyMap[justify],
        className
      )}
      {...props}
    />
  );
}
