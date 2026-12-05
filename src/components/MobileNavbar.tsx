import React, { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { ViewMode, AuthUser, UserRole } from '../types';
import { AUTH_GATES_ENABLED } from '../config';
import { DaButton, DaText } from './ui';
import { MobileNavbarFooter } from './mobile-navbar/MobileNavbarFooter';
import { MobileNavbarScreenList } from './mobile-navbar/MobileNavbarScreenList';
import type { NavbarScreen } from './mobile-navbar/types';

export type { NavbarScreen } from './mobile-navbar/types';

interface MobileNavbarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewMode;
  screens: NavbarScreen[];
  onNavigate: (view: ViewMode) => void;
  onOpenMobilePreview: () => void;
  currentUser: AuthUser | null;
  onOpenAuth: (role?: UserRole, mode?: 'signin' | 'register') => void;
  onSignOut: () => void;
}

const primaryLinks: {
  label: string;
  view: ViewMode;
  role?: UserRole;
}[] = [
  { label: 'Marketplace', view: 'marketplace' },
  { label: 'For Creators', view: 'creator-studio', role: 'creator' },
  { label: 'For Affiliates', view: 'affiliate-dashboard', role: 'affiliate' },
];

export const MobileNavbar: React.FC<MobileNavbarProps> = ({
  isOpen,
  onClose,
  currentView,
  screens,
  onNavigate,
  onOpenMobilePreview,
  currentUser,
  onOpenAuth,
  onSignOut,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleDesktopResize = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleDesktopResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleDesktopResize);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (view: ViewMode, role?: UserRole) => {
    if (role && AUTH_GATES_ENABLED && !currentUser) {
      onOpenAuth(role, 'signin');
    } else {
      onNavigate(view);
    }
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-[70] md:hidden ${
        isOpen ? '' : 'pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col border-l border-border-soft bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border-soft px-5">
          <DaButton
            variant="ghost"
            size="none"
            onClick={() => handleLinkClick('landing')}
            className="items-center gap-2 text-left"
          >
            <DaText tag="span" variant="headlineMd" className="tracking-tight text-text-primary">
              KOVE
            </DaText>
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </DaButton>

          <DaButton
            variant="ghost"
            size="none"
            iconOnly
            icon="close"
            label="Close navigation menu"
            onClick={onClose}
            className="h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-surface-subtle hover:text-text-primary"
          />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-6">
          <DaText variant="overline" tag="p" className="px-1 text-neutral-400">
            Menu
          </DaText>

          <nav className="mt-2 space-y-1">
            {primaryLinks
              .filter(
                (link) =>
                  link.view !== "creator-studio" ||
                  currentUser?.role !== "affiliate",
              )
              .map((link) => {
              const isActive = currentView === link.view;
              return (
                <DaButton
                  key={link.label}
                  variant={isActive ? "tabActive" : "ghost"}
                  size="none"
                  onClick={() => handleLinkClick(link.view, link.role)}
                  className={`w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-neutral-700'
                  }`}
                >
                  <DaText tag="span" variant="bodySmall" className="text-inherit">{link.label}</DaText>
                  <ChevronRight
                    className={`h-4 w-4 ${
                      isActive ? 'text-primary' : 'text-neutral-300'
                    }`}
                  />
                </DaButton>
              );
            })}
          </nav>

          <MobileNavbarScreenList
            screens={screens}
            currentView={currentView}
            onSelect={(view) => handleLinkClick(view)}
          />
        </div>

        {/* Footer */}
        <MobileNavbarFooter
          currentUser={currentUser}
          onClose={onClose}
          onOpenAuth={onOpenAuth}
          onOpenMobilePreview={onOpenMobilePreview}
          onSignOut={onSignOut}
        />
      </aside>
    </div>
  );
};
