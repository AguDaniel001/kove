import { AuthModal } from "./components/AuthModal";
import { CreateProductModal } from "./components/CreateProductModal";
import { MobileShowcaseModal } from "./components/MobileShowcaseModal";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { DashboardRoutes } from "./app/DashboardRoutes";
import { StandaloneRoutes } from "./app/StandaloneRoutes";
import { useAppController } from "./app/useAppController";
import { KycModal } from "./features/kyc/components/KycModal";
import { Check } from "lucide-react";

export default function App() {
  const controller = useAppController();
  const { state, actions } = controller;

  const isWithSidebar =
    state.currentView === "marketplace" ||
    state.currentView === "product-detail" ||
    state.currentView === "creator-studio" ||
    state.currentView === "affiliate-dashboard" ||
    state.currentView === "library" ||
    state.currentView === "notifications" ||
    state.currentView === "settings" ||
    state.currentView === "profile-settings";

  return (
    <div
      className={`${isWithSidebar ? "h-[100dvh] overflow-hidden" : "min-h-screen"} bg-canvas flex flex-col font-sans`}
    >
      {!isWithSidebar && (
        <Navbar
          currentView={state.currentView}
          onNavigate={actions.setCurrentView}
          onOpenMobilePreview={() => actions.setIsMobileModalOpen(true)}
          cartCount={state.libraryItems.length}
          currentUser={state.currentUser}
          onOpenAuth={actions.openAuth}
          onSignOut={actions.handleSignOut}
          workspace={state.workspace}
        />
      )}

      {isWithSidebar ? (
        <div className="flex-1 min-h-0 flex max-w-7xl w-full mx-auto border-x border-border-soft bg-white shadow-xs overflow-hidden">
          <div className="hidden md:block h-full shrink-0">
            <Sidebar
              currentView={state.currentView}
              onNavigate={actions.setCurrentView}
              unreadNotificationCount={
                state.notifications.filter((notification) => notification.unread)
                  .length
              }
              creatorActiveTab={state.creatorActiveTab}
              onSelectCreatorTab={actions.setCreatorActiveTab}
              affiliateActiveTab={state.affiliateActiveTab}
              onSelectAffiliateTab={actions.setAffiliateActiveTab}
              creatorPlan={state.creatorPlan}
              workspace={state.workspace}
              accountRole={state.currentUser?.role ?? null}
            />
          </div>
          <DashboardRoutes controller={controller} />
        </div>
      ) : (
        <StandaloneRoutes controller={controller} />
      )}

      <AuthModal
        isOpen={state.isAuthModalOpen}
        onClose={() => actions.setIsAuthModalOpen(false)}
        onSuccess={actions.handleSignUpSuccess}
        initialRole={state.authModalRole}
        initialMode={state.authModalMode}
      />
      <CreateProductModal
        isOpen={state.isCreateProductOpen}
        onClose={() => actions.setIsCreateProductOpen(false)}
        onCreateProduct={actions.handleCreateProduct}
        creatorPlan={state.creatorPlan}
      />
      <MobileShowcaseModal
        isOpen={state.isMobileModalOpen}
        onClose={() => actions.setIsMobileModalOpen(false)}
        products={state.products.filter(
          (product) => (product.status ?? "published") === "published",
        )}
      />
      <KycModal enabled={Boolean(state.currentUser)} />
      {state.toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-cta text-white px-4 py-3 rounded-xl shadow-xl border border-neutral-700 text-xs font-medium flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-white">
            <Check className="w-2.5 h-2.5" />
          </div>
          <span>{state.toastMessage}</span>
        </div>
      )}
    </div>
  );
}
