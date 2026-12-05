import { Stack } from "@/layout";
import { DaText } from "../../../../components/ui";

interface ReaderChapterProps {
  activeChapter: number;
}

const titles = [
  "The Modern Content Flywheel",
  "Hook Architecture & The 3-Second Retention Law",
  "Monetization Pipelines & Evergreen Distribution",
];

export function ReaderChapter({ activeChapter }: ReaderChapterProps) {
  return (
    <>
      <div className="border-b border-border-soft pb-6 text-center">
        <DaText variant="overline" tag="span" color="muted" className="font-sans text-xs tracking-widest text-neutral-400">
          Chapter {activeChapter} of 3
        </DaText>
        <DaText variant="sectionTitle" tag="h2" className="mt-1 text-2xl">{titles[activeChapter - 1]}</DaText>
      </div>
      {activeChapter === 1 && (
        <Stack gap="md" className="text-sm leading-relaxed text-neutral-800 sm:text-base">
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 first-letter:float-left first-letter:mr-2 first-letter:text-4xl first-letter:font-bold first-letter:text-primary sm:text-base">
            Digital products succeed when they transform subjective inspiration into repeatable, deterministic workflows. The traditional model of isolated course creation is broken: creators spend months filming video in isolation, only to launch to silence because they did not construct the affiliate distribution engine beforehand.
          </DaText>
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 sm:text-base">
            By packaging your core knowledge into atomic checklists, editable templates, and structured decision trees, you reduce the time-to-value for the customer from 12 hours of lecture video down to 15 minutes of direct execution.
          </DaText>
          <DaText variant="quote" tag="blockquote" className="my-4 border-l-2 border-primary pl-4 font-sans text-xs text-neutral-600">
            &quot;Influence without distribution infrastructure is merely performance art. True enterprise occurs when your affiliates can share your products with zero friction.&quot;
          </DaText>
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 sm:text-base">
            In the subsequent chapters, we deconstruct the exact 2026 pricing matrices and affiliate split architectures tested across Nigeria and global remote creator economies.
          </DaText>
        </Stack>
      )}
      {activeChapter === 2 && (
        <Stack gap="md" className="text-sm leading-relaxed text-neutral-800 sm:text-base">
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 sm:text-base">
            Every high-performing organic short-form asset obeys three mechanical laws: the visual disruption within 0.8 seconds, the contradiction premise within 3.0 seconds, and the immediate promise of a tangible unlock.
          </DaText>
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 sm:text-base">
            When preparing marketing assets for your affiliates, supply them with tested hook scripts rather than generic product screenshots. Give them 3 variations: the Counter-Intuitive Truth, the Pain-Amplification Hook, and the Step-by-Step Breakdown.
          </DaText>
        </Stack>
      )}
      {activeChapter === 3 && (
        <Stack gap="md" className="text-sm leading-relaxed text-neutral-800 sm:text-base">
          <DaText variant="bodyRelaxed" tag="p" color="secondary" className="text-sm text-neutral-800 sm:text-base">
            Automating payments via local settlement rails like Paystack and enforcing a 7-day refund hold ensures zero cashflow deficits. Affiliates are incentivized when their dashboards update in real time with transparent conversion logs.
          </DaText>
        </Stack>
      )}
    </>
  );
}
