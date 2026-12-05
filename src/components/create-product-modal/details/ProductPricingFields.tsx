import { DaInput } from "../../ui";
import type { CreateProductModalModel } from "../CreateProductModalModel";

export function ProductPricingFields({ model }: { model: CreateProductModalModel }) {
  const minimumCommission = model.creatorPlan === "pro" ? 15 : 20;

  return (
    <div className="grid grid-cols-2 gap-3">
      <DaInput
        label="Price (₦)"
        type="text"
        inputMode="numeric"
        size="sm"
        value={model.price ? model.price.toLocaleString("en-US") : ""}
        onChange={(event) => {
          const digits = event.target.value.replace(/[^\d]/g, "");
          model.setPrice(digits ? Number(digits) : 0);
        }}
        inputClassName="font-semibold tabular-nums"
      />
      <DaInput
        label="Affiliate commission (%)"
        type="number"
        size="sm"
        min={minimumCommission}
        max={25}
        step={1}
        helperText={`${minimumCommission}%–25%`}
        value={model.commissionRate}
        onChange={(event) => model.setCommissionRate(Number(event.target.value))}
      />
    </div>
  );
}
