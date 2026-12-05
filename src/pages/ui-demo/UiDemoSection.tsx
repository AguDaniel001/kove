import type { ReactNode } from "react";
import { DaText } from "../../components/ui";
import { cn } from "@/lib/utils/utils";

interface UiDemoSectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function UiDemoSection({
  id,
  title,
  description,
  children,
}: UiDemoSectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-5 max-w-2xl">
        <DaText variant="overline" tag="p">
          {id.replace("-", " ")}
        </DaText>
        <DaText variant="sectionTitleSm" tag="h2" className="mt-1">
          {title}
        </DaText>
        <DaText variant="bodyMd" tag="p" className="mt-1.5">
          {description}
        </DaText>
      </div>
      {children}
    </section>
  );
}

interface UiDemoBlockProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function UiDemoBlock({ label, children, className }: UiDemoBlockProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-soft bg-surface p-4 sm:p-5 shadow-xs",
        className,
      )}
    >
      <DaText
        variant="overline"
        tag="p"
        className="mb-3.5 text-text-muted"
      >
        {label}
      </DaText>
      {children}
    </div>
  );
}
