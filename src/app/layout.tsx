import type { Metadata } from 'next'
import { Barlow_Condensed, Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

// ── Fonts ──────────────────────────────────────────────────────────────────
const barlowCondensed = Barlow_Condensed({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// ── Root metadata (overridden per page) ───────────────────────────────────
export const metadata: Metadata = {
  // Default title template — each page's `title` string fills %s
  title: {
    template: '%s | Schneider Haus',
    default: 'Schneider Haus | Fine Carpentry & Custom Woodwork | Victoria, BC',
  },
  description:
    'Schneider Haus crafts bespoke furniture, custom cabinetry, and fine millwork for discerning clients across Victoria and Vancouver Island. Precision joinery. Enduring beauty.',
  metadataBase: new URL('https://schneiderhaus.ca'), // TODO: confirm domain before launch
  keywords: [
    'custom furniture Victoria BC',
    'fine carpentry Victoria BC',
    'custom cabinetry Victoria BC',
    'bespoke woodwork Victoria BC',
    'kitchen cabinets Victoria BC',
    'custom woodworking Vancouver Island',
    'built-in cabinetry Victoria',
    'finish carpentry Victoria BC',
    'handcrafted furniture Victoria',
    'millwork Victoria BC',
    'custom dining table Victoria',
    'bespoke cabinetry Vancouver Island',
    'German craftsmanship Victoria',
  ],
  authors: [{ name: 'Schneider Haus' }],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://schneiderhaus.ca',
    siteName: 'Schneider Haus',
    // TODO: add /public/images/og-image.jpg (1200×630, shows a hero piece of work)
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Schneider Haus — Fine Carpentry, Victoria BC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={[
        barlowCondensed.variable,
        cormorantGaramond.variable,
        inter.variable,
      ].join(' ')}
    >
      <body>{children}</body>
    </html>
  )
}
