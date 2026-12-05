import { useState } from "react";
import type { CreatorPlanType, Product } from "../../types";
import type { CreatorChartRange, CreatorTab } from "../../components/sections/creator";

export function useCreatorStudioState(
  products: Product[],
  propActiveTab: CreatorTab | undefined,
  propCreatorPlan: CreatorPlanType,
  onUpgradePlan?: () => void,
  onDowngradePlan?: () => void,
) {
  const [internalPlan, setInternalPlan] = useState<CreatorPlanType>(propCreatorPlan);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [subscribingPro, setSubscribingPro] = useState(false);
  const [planSuccessToast, setPlanSuccessToast] = useState<string | null>(null);
  const [internalTab, setInternalTab] = useState<CreatorTab>("overview");
  const [chartRange, setChartRange] = useState<CreatorChartRange>("7days");

  const activePlan = propCreatorPlan || internalPlan;
  const activeTab = propActiveTab || internalTab;
  const totalSalesAmount = products.reduce((total, product) => total + product.price * product.salesCount, 0);
  const totalCreatorEarnings = Math.round(totalSalesAmount * 0.8);

  const handleSelectPlan = (plan: CreatorPlanType) => {
    if (plan === "pro") {
      setSubscribingPro(true);
      setTimeout(() => {
        setSubscribingPro(false);
        setInternalPlan("pro");
        onUpgradePlan?.();
        setShowPlanModal(false);
        setPlanSuccessToast("Upgraded to Pro Plan (₦6,000/mo)! 15% min commission & custom affiliate selection unlocked.");
        setTimeout(() => setPlanSuccessToast(null), 5000);
      }, 600);
    } else {
      setInternalPlan("free");
      onDowngradePlan?.();
      setShowPlanModal(false);
      setPlanSuccessToast("Switched to Free Plan.");
      setTimeout(() => setPlanSuccessToast(null), 4000);
    }
  };

  return {
    activePlan, showPlanModal, setShowPlanModal, subscribingPro, planSuccessToast,
    activeTab, setInternalTab, chartRange, setChartRange,
    totalSalesAmount, totalCreatorEarnings, handleSelectPlan,
  };
}
