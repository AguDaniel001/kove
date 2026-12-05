import type { AffiliateInvitation } from "../types";

export const INITIAL_INVITATIONS: AffiliateInvitation[] = [
  {
    id: 'inv-1',
    creatorId: 'usr-signed-in',
    creatorName: 'Tayo Studios',
    affiliateId: 'aff-chidi',
    affiliateUsername: '@chidi_growth',
    productId: 'prod-creator-toolkit',
    productTitle: 'The Content Creator Toolkit',
    offeredCommissionRate: 25,
    message: 'Hey Chidi, loved your recent X breakdown on creator monetization. Would love for you to promote our toolkit with an upgraded 25% commission rate!',
    status: 'pending',
    sentDate: '2 hours ago'
  }
];
