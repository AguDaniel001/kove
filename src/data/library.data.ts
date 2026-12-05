import type { LibraryItem } from "../types";

export const INITIAL_LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'lib-1',
    productId: 'prod-creator-toolkit',
    title: 'The Content Creator Toolkit',
    format: 'eBook',
    coverImage: '/images/photo-1544716278-ca5e3f4abd8c-w800.jpg',
    purchasedDate: 'Apr 24, 2025',
    downloadUrl: '#',
    fileSize: '18.4 MB (PDF + Templates)',
    totalPages: 48,
    contentSnippet: 'Chapter 1: The Modern Content Flywheel. Why static publishing is dead and how to transform every single piece of content into an evergreen acquisition engine...'
  },
  {
    id: 'lib-2',
    productId: 'prod-notion-pack',
    title: 'Ultimate Notion Template Pack',
    format: 'Templates',
    coverImage: '/images/photo-1517842645767-c639042777db-w800.jpg',
    purchasedDate: 'Apr 18, 2025',
    downloadUrl: '#',
    fileSize: 'Notion Workspace Link',
    contentSnippet: 'Included templates: 1. Executive Master Dashboard, 2. CRM & Client Portal, 3. Content Pipeline, 4. Financial Ledger.'
  },
  {
    id: 'lib-3',
    productId: 'prod-ig-growth',
    title: 'Instagram Growth Blueprint',
    format: 'Course',
    coverImage: '/images/photo-1611162617213-7d7a39e9b1d7-w800.jpg',
    purchasedDate: 'Apr 12, 2025',
    downloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fileSize: '4.5 Hours Video Stream',
    lessons: [
      {
        title: 'Module 1: The 2026 Short-Form Algorithm Unpacked',
        duration: '24:10',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        completed: true
      },
      {
        title: 'Module 2: Hook Architecture & The 3-Second Retention Law',
        duration: '32:45',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        completed: true
      },
      {
        title: 'Module 3: Converting Followers to Paying Newsletter Subs',
        duration: '41:15',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        completed: false
      },
      {
        title: 'Module 4: Automating DMs into High-Ticket Bookings',
        duration: '38:00',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
        completed: false
      }
    ]
  },
  {
    id: 'lib-4',
    productId: 'prod-midnight-gidi-album',
    title: 'Midnight in Gidi (Full Studio Music Album)',
    format: 'Music',
    coverImage: '/images/photo-1511671782779-c97d3d27a1d4-w800.jpg',
    purchasedDate: 'Apr 25, 2025',
    downloadUrl: '#',
    audioUrl: 'https://cdn.freesound.org/previews/612/612610_5674468-lq.mp3',
    fileSize: '10 Tracks · Lossless WAV & 320kbps MP3 (142 MB)',
    tracks: [
      {
        title: '01. Third Mainland Bridge (Intro)',
        duration: '02:45',
        audioUrl: 'https://cdn.freesound.org/previews/612/612610_5674468-lq.mp3'
      },
      {
        title: '02. Neon Island Nights (feat. Tiwa)',
        duration: '03:22',
        audioUrl: 'https://cdn.freesound.org/previews/566/566270_5674468-lq.mp3'
      },
      {
        title: '03. Eko Atlantic Groove',
        duration: '03:15',
        audioUrl: 'https://cdn.freesound.org/previews/530/530415_11861866-lq.mp3'
      },
      {
        title: '04. Lekki Toll Twilight',
        duration: '03:50',
        audioUrl: 'https://cdn.freesound.org/previews/612/612610_5674468-lq.mp3'
      }
    ]
  },
  {
    id: 'lib-5',
    productId: 'prod-lagos-hustle-film',
    title: 'Lagos Hustle (Feature Documentary Film)',
    format: 'Course',
    coverImage: '/images/photo-1485846234645-a62644f84728-w800.jpg',
    purchasedDate: 'Apr 26, 2025',
    downloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fileSize: '4K Stream · 1h 42m Master Cut',
    lessons: [
      {
        title: 'Part 1: The Port of Apapa & Street Logistics',
        duration: '32:10',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        completed: true
      },
      {
        title: 'Part 2: The Yaba Tech Corridor & Computer Village',
        duration: '35:40',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        completed: false
      },
      {
        title: 'Part 3: Island Capital & The Night Economy',
        duration: '34:25',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        completed: false
      }
    ]
  }
];
