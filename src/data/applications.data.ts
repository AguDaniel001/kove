import type { AffiliateApplication } from "../types";

export const INITIAL_AFFILIATE_APPLICATIONS: AffiliateApplication[] = [
  {
    id: 'app-1',
    productId: 'prod-creator-toolkit',
    productTitle: 'The Content Creator Toolkit',
    applicantName: 'Tayo Promotes',
    applicantHandle: '@TayoPromotes',
    applicantAvatar: '/images/photo-1534528741775-53994a69daeb-w150.jpg',
    applicantBio: 'Curating the absolute best digital products, tech masterclasses, and creative toolkits for an audience of 65k+ creators in Nigeria and UK.',
    socialLinks: [
      { platform: 'Twitter', url: 'https://x.com/tayopromotes' },
      { platform: 'Instagram', url: 'https://instagram.com/tayopromotes' }
    ],
    status: 'approved',
    submittedDate: 'Apr 22, 2025',
    commissionRate: 20,
    clicks: 342,
    conversions: 18,
    earnings: 4850,
    uniqueRefCode: 'tayopromotes',
    specialPromotionLink: 'https://kove.network/buy/prod-creator-toolkit?ref=tayopromotes'
  },
  {
    id: 'app-2',
    productId: 'prod-midnight-gidi-album',
    productTitle: 'Midnight in Gidi (Full Studio Music Album)',
    applicantName: 'Tayo Promotes',
    applicantHandle: '@TayoPromotes',
    applicantAvatar: '/images/photo-1534528741775-53994a69daeb-w150.jpg',
    applicantBio: 'Curating the absolute best digital products, tech masterclasses, and creative toolkits for an audience of 65k+ creators in Nigeria and UK.',
    socialLinks: [
      { platform: 'Twitter', url: 'https://x.com/tayopromotes' },
      { platform: 'Instagram', url: 'https://instagram.com/tayopromotes' }
    ],
    status: 'approved',
    submittedDate: 'Apr 24, 2025',
    commissionRate: 20,
    clicks: 128,
    conversions: 7,
    earnings: 2380,
    uniqueRefCode: 'tayopromotes',
    specialPromotionLink: 'https://kove.network/buy/prod-midnight-gidi-album?ref=tayopromotes'
  },
  {
    id: 'app-3',
    productId: 'prod-lagos-hustle-film',
    productTitle: 'Lagos Hustle (Feature Documentary Film)',
    applicantName: 'Tayo Promotes',
    applicantHandle: '@TayoPromotes',
    applicantAvatar: '/images/photo-1534528741775-53994a69daeb-w150.jpg',
    applicantBio: 'Curating the absolute best digital products, tech masterclasses, and creative toolkits for an audience of 65k+ creators in Nigeria and UK.',
    socialLinks: [
      { platform: 'Twitter', url: 'https://x.com/tayopromotes' },
      { platform: 'Instagram', url: 'https://instagram.com/tayopromotes' }
    ],
    status: 'pending',
    submittedDate: 'Today, 3 hours ago',
    commissionRate: 20,
    clicks: 0,
    conversions: 0,
    earnings: 0,
    uniqueRefCode: 'tayo_hustle',
    specialPromotionLink: 'https://kove.network/buy/prod-lagos-hustle-film?ref=tayo_hustle'
  },
  {
    id: 'app-4',
    productId: 'prod-financial-freedom',
    productTitle: 'Financial Freedom eBook',
    applicantName: 'Tayo Promotes',
    applicantHandle: '@TayoPromotes',
    applicantAvatar: '/images/photo-1534528741775-53994a69daeb-w150.jpg',
    applicantBio: 'Curating the absolute best digital products, tech masterclasses, and creative toolkits for an audience of 65k+ creators in Nigeria and UK.',
    socialLinks: [
      { platform: 'Twitter', url: 'https://x.com/tayopromotes' },
      { platform: 'Instagram', url: 'https://instagram.com/tayopromotes' }
    ],
    status: 'rejected',
    submittedDate: 'Apr 20, 2025',
    commissionRate: 15,
    clicks: 0,
    conversions: 0,
    earnings: 0,
    uniqueRefCode: 'tayo_fin',
    rejectionReason: 'Creator requires a dedicated personal finance newsletter or podcast with at least 5,000 subscribers before approving high-tier finance guides. You may update your bio and re-apply in 30 days.'
  },
  {
    id: 'app-5',
    productId: 'prod-notion-pack',
    productTitle: 'Ultimate Notion Template Pack',
    applicantName: 'Fola Systems',
    applicantHandle: '@folasystems',
    applicantAvatar: '/images/photo-1507003211169-0a1dd7228f2d-w150.jpg',
    applicantBio: 'Productivity coach and Notion ambassador. Reviews software setups and digital workflows for remote knowledge workers.',
    socialLinks: [
      { platform: 'YouTube', url: 'https://youtube.com/@folasystems' },
      { platform: 'Twitter', url: 'https://x.com/folasystems' }
    ],
    status: 'approved',
    submittedDate: 'Apr 23, 2025',
    commissionRate: 15,
    clicks: 188,
    conversions: 9,
    earnings: 1250,
    uniqueRefCode: 'fola_notion',
    specialPromotionLink: 'https://kove.network/buy/prod-notion-pack?ref=fola_notion'
  },
  {
    id: 'app-6',
    productId: 'prod-ig-growth',
    productTitle: 'Instagram Growth Blueprint',
    applicantName: 'Amara Chi',
    applicantHandle: '@amarachi_co',
    applicantAvatar: '/images/photo-1517841905240-472988babdf9-w150.jpg',
    applicantBio: 'Brand strategist & social storytelling lead. Helping African digital businesses scale through authentic video.',
    socialLinks: [
      { platform: 'Instagram', url: 'https://instagram.com/amarachi_co' },
      { platform: 'TikTok', url: 'https://tiktok.com/@amarachi_co' }
    ],
    status: 'pending',
    submittedDate: 'Today, 2 hours ago',
    commissionRate: 20,
    clicks: 0,
    conversions: 0,
    earnings: 0,
    uniqueRefCode: 'amara_growth'
  }
];
