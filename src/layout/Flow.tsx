import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils/utils";
import type { SpacingSize } from "./shared";

const flowSpaceMap: Record<SpacingSize, string> = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
  none: "0px",
};

export interface FlowProps<T extends ElementType = "div"> {
  as?: T;
  size?: SpacingSize;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Flow<T extends ElementType = "div">({
  as,
  size = "md",
  className,
  style,
  ref,
  ...props
}: FlowProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof FlowProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref as never}
      className={cn("[&>*+*]:mt-[var(--flow-space)]", className)}
      style={
        {
          ...style,
          "--flow-space": flowSpaceMap[size],
        } as CSSProperties
      }
      {...props}
    />
  );
}
