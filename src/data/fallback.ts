export interface WebCategory {
  id: string;
  name: string;
  slug: string;
  active: boolean;
  launchNote?: string | null;
}

export interface WebProduct {
  id: string;
  name: string;
  description?: string;
  categoryId?: string;
  dailyPrice: number;
  securityDeposit: number;
  location: string;
  city?: string;
  condition?: string;
  rating: number;
  imageUrl: string;
}

export interface WebSettings {
  commissionPercent: number;
  freeCancellationHours: number;
  supportEmail: string;
  supportPhone: string;
}

export const CATEGORY_IMAGES: Record<string, string> = {
  cameras: '/images/camera-canon-r50.jpg',
  electronics: '/images/electronics-laptop.jpg',
  tools: '/images/tools-drill.jpg',
  outdoor: '/images/outdoor-tent.jpg',
  home: '/images/home-chair.jpg',
  bikes: '/images/bikes-commuter.jpg',
};

export const FALLBACK_CATEGORIES: WebCategory[] = [
  { id: 'cameras', name: 'Cameras & Gear', slug: 'cameras', active: true },
  { id: 'electronics', name: 'Electronics', slug: 'electronics', active: true },
  { id: 'tools', name: 'Power Tools', slug: 'tools', active: true },
  { id: 'outdoor', name: 'Outdoor & Camping', slug: 'outdoor', active: true },
  { id: 'home', name: 'Home Essentials', slug: 'home', active: true },
  {
    id: 'bikes',
    name: 'Bikes & Scooters',
    slug: 'bikes',
    active: false,
    launchNote: 'Bikes & Scooters unlock after DL, RC & insurance verification rollout.',
  },
];

export const FALLBACK_PRODUCTS: WebProduct[] = [
  {
    id: 'canon-r50',
    name: 'Canon EOS R50 Mirrorless Kit',
    categoryId: 'cameras',
    dailyPrice: 1200,
    securityDeposit: 3000,
    location: 'Noida Sector 62',
    city: 'Noida',
    condition: 'Like New',
    rating: 4.9,
    imageUrl: '/images/camera-canon-r50.jpg',
  },
  {
    id: 'lens-kit',
    name: 'Prime Lens & Gimbal Creator Kit',
    categoryId: 'cameras',
    dailyPrice: 950,
    securityDeposit: 2500,
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    condition: 'Like New',
    rating: 4.9,
    imageUrl: '/images/camera-lens-kit.jpg',
  },
  {
    id: 'macbook-pro',
    name: 'Creator Laptop (16GB / 512GB)',
    categoryId: 'electronics',
    dailyPrice: 900,
    securityDeposit: 3500,
    location: 'Gurugram Cyber City',
    city: 'Gurugram',
    condition: 'Like New',
    rating: 4.8,
    imageUrl: '/images/electronics-laptop.jpg',
  },
  {
    id: 'tablet-pro',
    name: 'Pro Tablet + Stylus Bundle',
    categoryId: 'electronics',
    dailyPrice: 650,
    securityDeposit: 2000,
    location: 'Koramangala, Bengaluru',
    city: 'Bengaluru',
    condition: 'Good',
    rating: 4.8,
    imageUrl: '/images/electronics-tablet.jpg',
  },
  {
    id: 'drill-kit',
    name: 'Cordless Impact Drill Kit',
    categoryId: 'tools',
    dailyPrice: 400,
    securityDeposit: 1000,
    location: 'Noida Sector 18',
    city: 'Noida',
    condition: 'Good',
    rating: 4.7,
    imageUrl: '/images/tools-drill.jpg',
  },
  {
    id: 'pressure-washer',
    name: 'Compact Electric Pressure Washer',
    categoryId: 'tools',
    dailyPrice: 550,
    securityDeposit: 1200,
    location: 'Whitefield, Bengaluru',
    city: 'Bengaluru',
    condition: 'Like New',
    rating: 4.8,
    imageUrl: '/images/tools-washer.jpg',
  },
  {
    id: 'camping-tent',
    name: '4-Person Waterproof Camping Tent',
    categoryId: 'outdoor',
    dailyPrice: 700,
    securityDeposit: 1500,
    location: 'HSR Layout, Bengaluru',
    city: 'Bengaluru',
    condition: 'Like New',
    rating: 4.9,
    imageUrl: '/images/outdoor-tent.jpg',
  },
  {
    id: 'espresso-maker',
    name: 'Home Espresso Coffee Machine',
    categoryId: 'home',
    dailyPrice: 600,
    securityDeposit: 1500,
    location: 'South Delhi',
    city: 'Delhi',
    condition: 'Like New',
    rating: 4.9,
    imageUrl: '/images/home-espresso.jpg',
  },
];
