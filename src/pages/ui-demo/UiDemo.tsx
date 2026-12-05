import {
  DaButton,
  DaPlanBadge,
  DaText,
} from "../../components/ui";
import { Cluster, Container, Flow, Inline } from "@/layout";
import { DEMO_SECTIONS } from "./uiDemo.data";
import { TypographyShowcase } from "./showcases/TypographyShowcase";
import { ButtonsShowcase } from "./showcases/ButtonsShowcase";
import { InputsShowcase } from "./showcases/InputsShowcase";
import { SelectionShowcase } from "./showcases/SelectionShowcase";
import { IdentityShowcase } from "./showcases/IdentityShowcase";
import { SurfacesShowcase } from "./showcases/SurfacesShowcase";
import { FeedbackShowcase } from "./showcases/FeedbackShowcase";

export function UiDemo() {
  return (
    <div className="pb-16">
      <header className="border-b border-border-soft bg-surface">
        <Container size="wide" className="py-10 sm:py-14">
          <Inline gap="sm" className="mb-4">
            <DaPlanBadge plan="pro" size="sm" />
            <DaText variant="overline" tag="span">
              Design system
            </DaText>
          </Inline>

          <DaText variant="heroTitle" tag="h1" className="max-w-3xl">
            KOVE UI components
          </DaText>

          <DaText variant="heroSubtitle" tag="p" className="mt-4">
            A living reference for the shared primitives in src/components/ui.
            Every example below uses the real exported component — nothing is
            mocked.
          </DaText>

          <Cluster gap="sm" className="mt-6">
            {DEMO_SECTIONS.map((section) => (
              <DaButton
                key={section.id}
                href={`#${section.id}`}
                variant="chip"
                size="sm"
              >
                {section.label}
              </DaButton>
            ))}
          </Cluster>
        </Container>
      </header>

      <Container size="wide" className="py-8 sm:py-12">
        <Flow size="2xl">
          <TypographyShowcase />
          <ButtonsShowcase />
          <InputsShowcase />
          <SelectionShowcase />
          <IdentityShowcase />
          <SurfacesShowcase />
          <FeedbackShowcase />
        </Flow>
      </Container>
    </div>
  );
}
