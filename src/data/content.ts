// ─────────────────────────────────────────────────────────
//  Site-wide content — swap placeholder copy and image
//  URLs for real assets before launch.
//
//  Images: drop final JPEGs into /public/images/ and update
//  the src values below from picsum URLs to '/images/xxx.jpg'.
//  Remove the picsum remotePatterns entry in next.config.ts
//  once all local files are in place.
// ─────────────────────────────────────────────────────────

interface SiteConfig {
  name: string
  wordmark: string
  tagline: string
  descriptor: string
  location: string
  serviceArea: string
  email: string
  phone: string // e.g. '+1 250 555 0100' — leave blank to hide
  formspreeId: string
}

export const siteConfig: SiteConfig = {
  name: 'Schneider Haus',
  wordmark: 'SCHNEIDER HAUS',
  tagline: 'Fine Carpentry',
  descriptor: 'woodworking for discerning spaces',
  location: 'Victoria, BC',
  serviceArea: 'Victoria & Vancouver Island',

  // TODO: replace with verified contact details before launch
  email: 'hello@schneiderhaus.ca',
  phone: '', // Add phone number when ready, e.g. '+1 250 555 0100'

  // TODO: sign up at formspree.io, create a form, paste the ID here
  formspreeId: 'REPLACE_WITH_FORMSPREE_ID',
}

// ── Homepage hero ─────────────────────────────────────────
export const heroImage = {
  // TODO: replace with '/images/hero.jpg' — portrait orientation recommended (2:3)
  src: 'https://picsum.photos/seed/woodcraft/900/1200',
  // TODO: describe the actual photo for screen readers
  alt: 'REPLACE: Detail of hand-cut dovetail joinery on a custom walnut cabinet',
  width: 900,
  height: 1200,
} as const

// ── Work gallery ──────────────────────────────────────────
// Layout pattern (3-col grid):
//   [1 — wide, col-span-2] [2 — portrait, col-span-1]
//   [3 — square] [4 — square] [5 — square]
//   [6 — panoramic, col-span-3]

export interface GalleryImage {
  id: number
  src: string
  alt: string
  caption: string
  location: string
  width: number
  height: number
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    // TODO: '/images/gallery-dining-table.jpg'
    src: 'https://picsum.photos/seed/cabinetry/1200/800',
    alt: 'REPLACE: Custom white oak dining table with hand-planed top, Fairfield',
    caption: 'White Oak Dining Table',
    location: 'Fairfield',
    width: 1200,
    height: 800,
  },
  {
    id: 2,
    // TODO: '/images/gallery-built-in.jpg'
    src: 'https://picsum.photos/seed/joinery/600/900',
    alt: 'REPLACE: Built-in bookcase with integrated lighting, Rockland',
    caption: 'Built-in Library',
    location: 'Rockland',
    width: 600,
    height: 900,
  },
  {
    id: 3,
    // TODO: '/images/gallery-kitchen-1.jpg'
    src: 'https://picsum.photos/seed/workshop/900/900',
    alt: 'REPLACE: Custom shaker-style kitchen cabinetry with dovetail drawers',
    caption: 'Kitchen Cabinetry',
    location: 'Oak Bay',
    width: 900,
    height: 900,
  },
  {
    id: 4,
    // TODO: '/images/gallery-detail-1.jpg'
    src: 'https://picsum.photos/seed/timber/900/900',
    alt: 'REPLACE: Close-up of hand-cut dovetail joint in black walnut',
    caption: 'Walnut Joinery Detail',
    location: '',
    width: 900,
    height: 900,
  },
  {
    id: 5,
    // TODO: '/images/gallery-vanity.jpg'
    src: 'https://picsum.photos/seed/millwork/900/900',
    alt: 'REPLACE: Custom bathroom vanity in white oak with integrated vessel sink',
    caption: 'Bathroom Vanity',
    location: 'James Bay',
    width: 900,
    height: 900,
  },
  {
    id: 6,
    // TODO: '/images/gallery-panoramic.jpg'
    src: 'https://picsum.photos/seed/finecarpentry/1800/800',
    alt: 'REPLACE: Full kitchen renovation with custom inset cabinetry and island',
    caption: 'Full Kitchen Renovation',
    location: 'Saanich',
    width: 1800,
    height: 800,
  },
]

// ── About page ────────────────────────────────────────────
export const aboutContent = {
  portrait: {
    // TODO: '/images/about-portrait.jpg' — warm, candid workshop shot
    src: 'https://picsum.photos/seed/craftsman/700/900',
    alt: 'REPLACE: [Name] in the workshop, Victoria BC',
    width: 700,
    height: 900,
  },

  // TODO: replace with actual name
  craftsmanName: 'REPLACE WITH NAME',

  // TODO: replace with real bio — keep it warm and personal
  bio: [
    "REPLACE: For over a decade, I've been building the kind of furniture and cabinetry that doesn't need to be replaced — pieces that become part of a home's story. Every project is built by hand from start to finish out of my Victoria workshop.",
    "REPLACE: Schneider Haus grew out of a conviction that the things we live with daily should be made well. That means careful material selection, traditional joinery where it matters, and no shortcuts.",
  ],

  specialties: [
    'Custom Furniture & Tables',
    'Built-in Cabinetry & Shelving',
    'Kitchen & Bathroom Cabinetry',
    'Architectural Millwork & Trim',
    'Doors, Windows & Interior Joinery',
    'Finish Carpentry',
  ],
} as const
