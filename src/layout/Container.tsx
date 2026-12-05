import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils/utils";
import type { ContainerSize } from "./shared";

const containerWidthMap: Record<Exclude<ContainerSize, "none">, string> = {
  content: "max-w-3xl",
  narrow: "max-w-5xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
  full: "max-w-full",
};

export interface ContainerProps<T extends ElementType = "div"> {
  as?: T;
  size?: Exclude<ContainerSize, "none">;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ref,
  ...props
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref as never}
      className={cn("w-full mx-auto", containerWidthMap[size], className)}
      {...props}
    />
  );
}
