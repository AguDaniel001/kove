import React, { useState } from 'react';
import { Smartphone, Menu } from 'lucide-react';
import { ViewMode, AuthUser, UserRole } from '../types';
import { AUTH_GATES_ENABLED } from '../config';
import { DaAccountMenu } from './composite';
import { MobileNavbar, type NavbarScreen } from './MobileNavbar';
import { DaButton, DaText } from './ui';
import { NavbarScreenSwitcher } from './navbar/NavbarScreenSwitcher';

const NAV_SCREENS: NavbarScreen[] = [
  { id: 'signup', label: '0. Sign Up & Onboarding (PRD)' },
  { id: 'login', label: '0. Sign In Page (Phone OTP)' },
  { id: 'landing', label: '1. Landing Page (Hero Split)' },
  { id: 'marketplace', label: '2. Marketplace (Card Grid)' },
  { id: 'product-detail', label: '3. Product Details (Toolkit)' },
  { id: 'creator-studio', label: '4. Creator Studio (Management)' },
  { id: 'affiliate-dashboard', label: '5. Affiliate Dashboard (Metrics)' },
  { id: 'checkout', label: '7. Customer Checkout Flow' },
  { id: 'library', label: '8. Buyer Library (Purchases)' },
  { id: 'ui-demo', label: 'UI Component Demo' }
];

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenMobilePreview: () => void;
  cartCount?: number;
  currentUser: AuthUser | null;
  onOpenAuth: (role?: UserRole, mode?: 'signin' | 'register') => void;
  onSignOut: () => void;
  workspace?: 'creator' | 'affiliate';
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenMobilePreview,
  cartCount = 0,
  currentUser,
  onOpenAuth,
  onSignOut,
  workspace = 'creator'
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const visibleScreens =
    currentUser?.role === 'affiliate'
      ? NAV_SCREENS.filter((screen) => screen.id !== 'creator-studio')
      : NAV_SCREENS;

  return (
    <>
      <header className="sticky top-0 z-40 shrink-0 bg-surface/95 backdrop-blur-md border-b border-border-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand & Primary Links */}
        <div className="flex items-center gap-8">
          <DaButton
            variant="ghost"
            size="none"
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 group text-left"
          >
            <DaText tag="span" variant="headlineMd" className="tracking-tight text-text-primary">
              KOVE
            </DaText>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          </DaButton>

          {/* Navigation items */}
          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-neutral-600">
            <DaButton
              variant="ghost"
              size="none"
              onClick={() => onNavigate('marketplace')}
              className={`text-[13px] font-medium hover:text-text-primary ${
                currentView === 'marketplace' ? 'text-text-primary font-semibold' : ''
              }`}
            >
              Marketplace
            </DaButton>
            {currentUser?.role !== 'affiliate' && (
              <DaButton
                variant="ghost"
                size="none"
                onClick={() => {
                  if (AUTH_GATES_ENABLED && !currentUser) {
                    onOpenAuth('creator', 'signin');
                  } else {
                    onNavigate('creator-studio');
                  }
                }}
                className={`text-[13px] font-medium hover:text-text-primary ${
                  currentView === 'creator-studio' ? 'text-text-primary font-semibold' : ''
                }`}
              >
                For Creators
              </DaButton>
            )}
            <DaButton
              variant="ghost"
              size="none"
              onClick={() => {
                if (AUTH_GATES_ENABLED && !currentUser) {
                  onOpenAuth('affiliate', 'signin');
                } else {
                  onNavigate('affiliate-dashboard');
                }
              }}
              className={`text-[13px] font-medium hover:text-text-primary ${
                currentView === 'affiliate-dashboard' ? 'text-text-primary font-semibold' : ''
              }`}
            >
              For Affiliates
            </DaButton>
          </nav>
        </div>

        {/* Center: Quick Interactive Screen Switcher for reviewing all reference screens */}
        <NavbarScreenSwitcher
          currentView={currentView}
          screens={visibleScreens}
          onNavigate={onNavigate}
        />

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Mobile phone simulation toggle */}
          <DaButton
            variant="secondary"
            size="sm"
            onClick={onOpenMobilePreview}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-neutral-700"
            title="Inspect the 3 responsive mobile screens from reference"
          >
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            <DaText tag="span" variant="bodySmall" className="hidden sm:inline text-inherit">Mobile Mockups</DaText>
          </DaButton>

          <div className="hidden sm:block">
            <DaAccountMenu
              currentUser={currentUser}
              onNavigate={onNavigate}
              onSignOut={onSignOut}
              workspace={workspace}
            />
          </div>

          {/* Mobile navigation trigger */}
          <DaButton
            variant="ghost"
            size="none"
            onClick={() => setShowMobileMenu(true)}
            aria-label="Open navigation menu"
            aria-expanded={showMobileMenu}
            aria-controls="mobile-navigation"
            className="md:hidden -mr-1 h-9 w-9 items-center justify-center rounded-lg text-neutral-700"
          >
            <Menu className="w-5 h-5" />
          </DaButton>
        </div>
      </div>
      </header>

      <MobileNavbar
        isOpen={showMobileMenu}
        onClose={() => setShowMobileMenu(false)}
        currentView={currentView}
        screens={visibleScreens}
        onNavigate={onNavigate}
        onOpenMobilePreview={onOpenMobilePreview}
        currentUser={currentUser}
        onOpenAuth={onOpenAuth}
        onSignOut={onSignOut}
      />
    </>
  );
};
