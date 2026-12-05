/**
 * Sidebar.tsx
 * ─────────────────────────────────────────────────────────────
 * Workspace navigation reflects the active workspace. Creator
 * accounts can switch between Creator and Affiliate from their
 * profile menu, while affiliate accounts are restricted to the
 * Affiliate Dashboard section.
 *
 * Store pages (marketplace, product-detail, library) are shared by
 * both dashboard sections.
 *
 * Composed entirely from the design system.
 * ─────────────────────────────────────────────────────────────
 */

import React from 'react';
import type { ViewMode, CreatorPlanType, UserRole } from '../types';
import { DaBadge, DaSidebarItem, DaSidebarSection } from './ui';
import { DaSidebar } from './layout';
import { SidebarWorkspaceNavigation } from './sidebar/SidebarWorkspaceNavigation';

export interface SidebarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  unreadNotificationCount?: number;
  creatorActiveTab?: 'overview' | 'products' | 'tracking-links' | 'payouts';
  onSelectCreatorTab?: (tab: 'overview' | 'products' | 'tracking-links' | 'payouts') => void;
  affiliateActiveTab?: 'overview' | 'payouts';
  onSelectAffiliateTab?: (tab: 'overview' | 'payouts') => void;
  creatorPlan?: CreatorPlanType;
  workspace?: 'creator' | 'affiliate';
  accountRole?: UserRole | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  unreadNotificationCount = 0,
  creatorActiveTab = 'overview',
  onSelectCreatorTab,
  affiliateActiveTab = 'overview',
  onSelectAffiliateTab,
  creatorPlan = 'free',
  workspace = 'creator',
  accountRole = null
}) => {
  /** Shared creator tab handler: switch tab, then land on the studio. */
  const openCreator = (tab: NonNullable<SidebarProps['creatorActiveTab']>) => {
    onSelectCreatorTab?.(tab);
    onNavigate('creator-studio');
  };

  /** Shared affiliate tab handler: switch tab, then land on the hub. */
  const openAffiliate = (tab: NonNullable<SidebarProps['affiliateActiveTab']>) => {
    onSelectAffiliateTab?.(tab);
    onNavigate('affiliate-dashboard');
  };

  return (
    <DaSidebar
      onLogoClick={() => onNavigate('landing')}
      footer={
        <>
          <DaSidebarItem
            icon="bell"
            iconTone="brand"
            activeTone="brand"
            label="Notifications"
            active={currentView === 'notifications'}
            className="font-normal"
            onClick={() => onNavigate('notifications')}
            trailing={
              unreadNotificationCount > 0 ? (
                <DaBadge
                  variant="count"
                  className="inline-flex h-5 min-w-5 items-center justify-center px-1 py-0"
                >
                  {unreadNotificationCount}
                </DaBadge>
              ) : undefined
            }
          />
          <DaSidebarItem
            icon="settings"
            iconTone="brand"
            activeTone="brand"
            label="Settings"
            active={
              currentView === 'settings' || currentView === 'profile-settings'
            }
            className="font-normal"
            onClick={() => onNavigate('settings')}
          />
          <DaSidebarItem
            icon="help-circle"
            iconTone="brand"
            label="Help & Docs"
            className="font-normal"
            onClick={() => {}}
          />
        </>
      }
    >
      <SidebarWorkspaceNavigation
        currentView={currentView}
        onNavigate={onNavigate}
        creatorPlan={creatorPlan}
        workspace={workspace}
        accountRole={accountRole}
        creatorActiveTab={creatorActiveTab}
        affiliateActiveTab={affiliateActiveTab}
        onOpenCreator={openCreator}
        onOpenAffiliate={openAffiliate}
      />

      {/* Shared store & library for both dashboards */}
      <DaSidebarSection key="store" label="Store" collapsible>
        <DaSidebarItem
          icon="store"
          iconTone="brand"
          label="Store"
          activeTone="brand"
          active={currentView === 'marketplace' || currentView === 'product-detail'}
          onClick={() => onNavigate('marketplace')}
        />

        <DaSidebarItem
          icon="book-open"
          iconTone="brand"
          label="My Library"
          activeTone="brand"
          active={currentView === 'library'}
          onClick={() => onNavigate('library')}
        />

        <DaSidebarItem
          icon="bookmark"
          iconTone="brand"
          label="Saved"
          onClick={() => onNavigate('marketplace')}
        />
      </DaSidebarSection>
    </DaSidebar>
  );
};
