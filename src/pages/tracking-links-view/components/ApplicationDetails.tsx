import { Inline } from "@/layout";
import { DaText } from "../../../components/ui";

const rows = [
  { label: "Product", value: "The Content Creator Toolkit" },
  { label: "Commission Rate", value: "20% (₦2,400 / sale)" },
  { label: "Submitted On", value: "Apr 22, 2025" },
  { label: "Status", value: "Approved" },
  { label: "Cookie Lifetime", value: "60 Days Attribution" },
];

export function ApplicationDetails() {
  return (
    <div className="bg-white rounded-2xl border border-border-card p-6 shadow-xs">
      <DaText variant="itemTitle" tag="h3" className="mb-4 text-sm">
        Application Details
      </DaText>

      <div className="divide-y divide-border-subtle text-xs">
        {rows.map((row) => (
          <Inline key={row.label} justify="between" className="py-3">
            <DaText variant="bodyMuted" tag="span">
              {row.label}
            </DaText>
            {row.label === "Status" ? (
              <DaText
                variant="bodyStrong"
                tag="span"
                color="brand"
                className="rounded bg-primary-muted px-2 py-0.5 text-[11px] font-semibold"
              >
                {row.value}
              </DaText>
            ) : row.label === "Commission Rate" ? (
              <DaText
                variant="valueSm"
                tag="span"
                color="brand"
              >
                {row.value}
              </DaText>
            ) : (
              <DaText
                variant={row.label === "Product" ? "bodyStrong" : "body"}
                tag="span"
                color={row.label === "Product" ? "primary" : "secondary"}
              >
                {row.value}
              </DaText>
            )}
          </Inline>
        ))}
      </div>
    </div>
  );
}
