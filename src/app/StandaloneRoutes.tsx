import { CheckoutView } from "../pages/checkout-view/CheckoutView";
import { LandingPage } from "../pages/landing-page/LandingPage";
import { LoginPage } from "../pages/login-page/LoginPage";
import { SignUpPage } from "../pages/sign-up-page/SignUpPage";
import { UiDemo } from "../pages/ui-demo/UiDemo";
import type { useAppController } from "./useAppController";

type Controller = ReturnType<typeof useAppController>;

interface StandaloneRoutesProps {
  controller: Controller;
}

export function StandaloneRoutes({ controller }: StandaloneRoutesProps) {
  const { state, actions } = controller;
  const selectedProduct = state.selectedProduct;

  return (
    <main className="flex-1">
      {state.currentView === "signup" && (
        <SignUpPage onSignUpSuccess={actions.handleSignUpSuccess} />
      )}
      {state.currentView === "login" && (
        <LoginPage onLoginSuccess={actions.handleLoginSuccess} />
      )}
      {state.currentView === "landing" && (
        <LandingPage
          onNavigate={actions.setCurrentView}
          featuredProducts={state.products.filter(
            (product) => (product.status ?? "published") === "published",
          )}
          onSelectProduct={(product) => {
            actions.setSelectedProduct(product);
            actions.setCurrentView("product-detail");
          }}
        />
      )}
      {state.currentView === "ui-demo" && <UiDemo />}
      {state.currentView === "checkout" && selectedProduct && (
        <CheckoutView
          product={selectedProduct}
          onNavigate={actions.setCurrentView}
          onCompletePurchase={actions.handleCompletePurchase}
          affiliateHandle={
            state.checkoutAffiliateHandle ||
            (state.currentUser?.name
              ? `@${state.currentUser.name.replace(/\s+/g, "")}`
              : "@TayoPromotes")
          }
        />
      )}
    </main>
  );
}
