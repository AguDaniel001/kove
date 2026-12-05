import type { Product } from "../../types";

export const PRODUCT_GROUP_1: Product[] = [
  {
    id: 'prod-creator-toolkit',
    title: 'The Content Creator Toolkit',
    category: 'eBooks',
    subCategory: 'Marketing',
    format: 'eBook',
    price: 12000,
    commissionRate: 20,
    rating: 4.8,
    reviewCount: 124,
    creatorName: 'Tayo Studios',
    creatorHandle: '@tayostudios',
    creatorAvatar: '/images/photo-1534528741775-53994a69daeb-w150.jpg',
    coverImage: '/images/photo-1544716278-ca5e3f4abd8c-w800.jpg',
    galleryImages: [
      '/images/photo-1544716278-ca5e3f4abd8c-w800.jpg',
      '/images/photo-1499750310107-5fef28a66643-w800.jpg',
      '/images/photo-1457369804613-52c61a468e7d-w800.jpg'
    ],
    description: 'A complete guide and resource pack to help you create, plan, and grow your content. Includes high-converting templates, content calendars, checklists, and step-by-step monetization strategies for independent creators.',
    features: [
      'Instant digital download & lifetime access',
      'High-res PDF + 24 editable Notion & Figma templates',
      'Pre-written viral hook formulas & caption blueprints',
      'Exclusive access to private creator discord circle'
    ],
    requirements: [
      'Must have an active audience in design, tech, marketing, or business',
      'Affiliates must disclose affiliate links as per ethical promotion policies',
      'No spamming, paid Google search ad bidding on branded terms, or misleading discount claims'
    ],
    marketingAssets: [
      {
        title: 'High-Res Vertical Story Banners (1080x1920)',
        type: 'Poster',
        size: '14.2 MB',
        downloadUrl: '#'
      },
      {
        title: 'Product Walkthrough Reel & Trailer Clip',
        type: 'Trailer',
        size: '48.6 MB',
        downloadUrl: '#'
      },
      {
        title: 'Top 10 High-Converting Email & X Swipe Files',
        type: 'Swipe File',
        size: '2.4 MB',
        downloadUrl: '#'
      }
    ],
    salesCount: 340,
    totalAffiliates: 48,
    instantDownload: true,
    publishedDate: 'Apr 10, 2025'
  },
  {
    id: 'prod-notion-pack',
    title: 'Ultimate Notion Template Pack',
    category: 'Templates',
    subCategory: 'Productivity',
    format: 'Templates',
    price: 8500,
    commissionRate: 15,
    rating: 4.9,
    reviewCount: 96,
    creatorName: 'Modern Flow',
    creatorHandle: '@modernflow',
    creatorAvatar: '/images/photo-1507003211169-0a1dd7228f2d-w150.jpg',
    coverImage: '/images/photo-1517842645767-c639042777db-w800.jpg',
    galleryImages: [
      '/images/photo-1517842645767-c639042777db-w800.jpg',
      '/images/photo-1484480974693-6ca0a78fb36b-w800.jpg'
    ],
    description: 'The all-in-one Notion OS for freelancers, remote teams, and solopreneurs. Manage projects, client CRM, income streams, and content pipelines seamlessly.',
    features: [
      'One-click Notion duplicate with full database relations',
      'Automated client onboarding portal and invoicing tracker',
      'Weekly task planner with GTD and time-blocking views',
      'Free lifetime formula and database updates'
    ],
    requirements: [
      'Promote honestly with genuine workspace screenshots',
      'Commissions cleared on the 7th of every calendar month'
    ],
    marketingAssets: [
      {
        title: 'Interactive Notion Preview Video',
        type: 'Trailer',
        size: '22.1 MB',
        downloadUrl: '#'
      },
      {
        title: 'Carousel Slide Kit for LinkedIn & Instagram',
        type: 'Banner',
        size: '8.4 MB',
        downloadUrl: '#'
      }
    ],
    salesCount: 215,
    totalAffiliates: 34,
    instantDownload: true,
    publishedDate: 'Apr 14, 2025'
  }
];
