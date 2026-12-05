import { AffiliateDashboard } from "../pages/affiliate-dashboard/AffiliateDashboard";
import { BuyerLibrary } from "../pages/buyer-library/BuyerLibrary";
import { CreatorStudio } from "../pages/creator-studio/CreatorStudio";
import { Marketplace } from "../pages/marketplace/Marketplace";
import { NotificationsView } from "../pages/notifications-view/NotificationsView";
import { ProductDetail } from "../pages/product-detail/ProductDetail";
import { SettingsView } from "../pages/settings-view/SettingsView";
import type { useAppController } from "./useAppController";

type Controller = ReturnType<typeof useAppController>;

interface DashboardRoutesProps {
  controller: Controller;
}

export function DashboardRoutes({ controller }: DashboardRoutesProps) {
  const { state, actions } = controller;
  const selectedProduct = state.selectedProduct;

  return (
    <main className="flex-1 min-w-0 min-h-0 overflow-y-auto">
      {state.currentView === "marketplace" && (
        <Marketplace
          products={state.products.filter(
            (product) => (product.status ?? "published") === "published",
          )}
          onSelectProduct={(product) => {
            actions.setSelectedProduct?.(product);
            actions.setCurrentView("product-detail");
          }}
          onNavigate={actions.setCurrentView}
          savedProductIds={state.savedProductIds}
          onToggleSave={actions.handleToggleSave}
          affiliates={state.affiliates}
          onBuyFromAffiliate={actions.handleBuyFromAffiliate}
          onApplyToPromote={actions.handleApplyToPromote}
          currentUser={state.currentUser}
          onSignOut={actions.handleSignOut}
          workspace={state.workspace}
        />
      )}
      {state.currentView === "product-detail" && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onNavigate={actions.setCurrentView}
          onApplyToPromote={actions.handleApplyToPromote}
          onBuyFromAffiliate={actions.handleBuyFromAffiliate}
          affiliates={state.affiliates}
          isSaved={state.savedProductIds.includes(selectedProduct.id)}
          onToggleSave={() => actions.handleToggleSave(selectedProduct.id)}
          currentUser={state.currentUser}
          onSignOut={actions.handleSignOut}
          workspace={state.workspace}
        />
      )}
      {state.currentView === "creator-studio" && (
        <CreatorStudio
          products={state.products}
          onOpenCreateProduct={() => actions.setIsCreateProductOpen(true)}
          onNavigate={actions.setCurrentView}
          onTestReferralPurchase={() => actions.setCurrentView("checkout")}
          onRequestPayoutSuccess={actions.handleRequestPayoutSuccess}
          recentActivities={state.recentActivities}
          activeTab={state.creatorActiveTab}
          onTabChange={actions.setCreatorActiveTab}
          creatorPlan={state.creatorPlan}
          onUpgradePlan={() => actions.setCreatorPlan?.("pro")}
          onDowngradePlan={() => actions.setCreatorPlan?.("free")}
          currentUser={state.currentUser}
          onSignOut={actions.handleSignOut}
        />
      )}
      {state.currentView === "affiliate-dashboard" && (
        <AffiliateDashboard
          onNavigate={actions.setCurrentView}
          applications={state.applications}
          onRequestPayoutSuccess={actions.handleRequestPayoutSuccess}
          activeTab={state.affiliateActiveTab}
          onTabChange={actions.setAffiliateActiveTab}
          currentUser={state.currentUser}
          onSignOut={actions.handleSignOut}
        />
      )}
      {state.currentView === "library" && (
        <BuyerLibrary
          items={state.libraryItems}
          onNavigate={actions.setCurrentView}
          buyerEmail={state.buyerEmail}
          currentUser={state.currentUser}
          onSignOut={actions.handleSignOut}
          workspace={state.workspace}
        />
      )}
      {(state.currentView === "settings" || state.currentView === "profile-settings") && (
        <SettingsView
          key={state.currentView}
          currentUser={state.currentUser}
          workspace={state.workspace}
          onNavigate={actions.setCurrentView}
          onSignOut={actions.handleSignOut}
          onUpdateProfile={actions.handleUpdateProfile}
          showToast={actions.showToast}
          theme={state.theme}
          onThemeChange={actions.setTheme}
          initialTab={state.currentView === "profile-settings" ? "profile-settings" : "account"}
        />
      )}
      {state.currentView === "notifications" && (
        <NotificationsView
          currentUser={state.currentUser}
          workspace={state.workspace}
          notifications={state.notifications}
          onOpenNotification={actions.handleOpenNotification}
          onMarkAllRead={actions.handleMarkAllNotificationsRead}
          onNavigate={actions.setCurrentView}
          onSignOut={actions.handleSignOut}
        />
      )}
    </main>
  );
}
