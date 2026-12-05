import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils/utils";
import { Container } from "./Container";
import type { ContainerSize, SectionPadding } from "./shared";

const sectionPaddingMap: Record<SectionPadding, string> = {
  sm: "py-4 sm:py-5",
  md: "py-6 sm:py-8",
  lg: "py-10 sm:py-12",
  xl: "py-14 sm:py-20",
  none: "py-0",
};

export interface SectionProps<T extends ElementType = "section"> {
  as?: T;
  padding?: SectionPadding;
  container?: ContainerSize;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export function Section<T extends ElementType = "section">({
  as,
  padding = "md",
  container = "default",
  className,
  children,
  ref,
  ...props
}: SectionProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof SectionProps<T>>) {
  const Component = as || "section";

  if (container === "none") {
    return (
      <Component
        ref={ref}
        className={cn(
          "px-4 sm:px-6",
          sectionPaddingMap[padding],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      className={cn("px-4 sm:px-6", sectionPaddingMap[padding], className)}
      {...props}
    >
      <Container size={container}>{children}</Container>
    </Component>
  );
}
