import { Cluster, Inline } from "@/layout";

export function CheckoutSteps({ step }: { step: 1 | 2 | 3 }) {
  return (
    <Cluster
      gap="none"
      className="gap-x-6 gap-y-2 border-b border-border-soft pb-4 text-xs font-semibold"
    >
      <Inline gap="sm">
        <Inline
          as="span"
          justify="center"
          className={`w-6 h-6 rounded-full text-xs ${
            step >= 1
              ? "bg-cta text-white"
              : "bg-neutral-200 text-neutral-600"
          }`}
        >
          1
        </Inline>
        <span className={step === 1 ? "text-text-primary" : "text-neutral-400"}>
          Customer Details
        </span>
      </Inline>

      <Inline gap="sm">
        <Inline
          as="span"
          justify="center"
          className={`w-6 h-6 rounded-full text-xs ${
            step >= 2
              ? "bg-cta text-white"
              : "bg-neutral-200 text-neutral-600"
          }`}
        >
          2
        </Inline>
        <span className={step === 2 ? "text-text-primary" : "text-neutral-400"}>
          Payment
        </span>
      </Inline>

      <Inline gap="sm">
        <Inline
          as="span"
          justify="center"
          className={`w-6 h-6 rounded-full text-xs ${
            step >= 3
              ? "bg-primary text-white"
              : "bg-neutral-200 text-neutral-600"
          }`}
        >
          3
        </Inline>
        <span className={step === 3 ? "text-primary" : "text-neutral-400"}>
          Confirmation
        </span>
      </Inline>
    </Cluster>
  );
}
