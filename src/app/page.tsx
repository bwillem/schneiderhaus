import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import GalleryGrid from '@/components/GalleryGrid'
import { siteConfig, heroImage, galleryImages } from '@/data/content'
import { blurDataURL } from '@/lib/image'

export const metadata: Metadata = {
  title: {
    absolute: 'Schneider Haus | Fine Carpentry & Custom Woodwork | Victoria, BC',
  },
  description:
    'Schneider Haus crafts bespoke furniture, custom cabinetry, and fine millwork for discerning clients across Victoria and Vancouver Island. Precision joinery. Enduring beauty.',
  openGraph: {
    title: 'Schneider Haus | Fine Carpentry | Victoria, BC',
    description:
      'Bespoke furniture, custom cabinetry, and fine millwork built by hand in Victoria, BC.',
    url: 'https://schneiderhaus.ca',
  },
}

const navLinks = [
  // { href: '/', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function WorkPage() {
  return (
    /*
     * Desktop: two-column split — left panel is fixed, right scrolls.
     * Mobile: single column, stacks top-to-bottom.
     */
    <div className="flex flex-col md:flex-row min-h-screen bg-cream">

      {/* ── Left panel ─────────────────────────────────────────────────── */}
      <aside
        aria-label="Site header and navigation"
        className="
          md:fixed md:top-0 md:left-0
          md:w-[40%] md:h-screen
          flex flex-col justify-between
          px-8 py-10
          md:px-12 md:py-14
          bg-cream
          border-b md:border-b-0 md:border-r
          border-warm-gray-100
          z-40
        "
      >
        {/* Wordmark + descriptor */}
        <div>
          <Link href="/" aria-label="Schneider Haus — home">
            <h1 className="font-condensed font-medium text-4xl sm:text-5xl md:text-[3.25rem] tracking-widest uppercase text-near-black leading-none mb-3">
              Schneider Haus
            </h1>
          </Link>
          <p className="font-serif italic text-warm-gray-600 text-lg md:text-xl leading-snug">
            <span className='not-italic'>
              {siteConfig.tagline} — {` `}
            </span>
            {siteConfig.location}
          </p>
          {/* <p className="text-xs text-warm-gray-400 tracking-wide mt-1">
            {siteConfig.location}
          </p> */}
        </div>

        {/* Tagline — visible on desktop, hidden on mobile to save space */}
        <p className="hidden md:block font-serif italic text-warm-gray-600 text-sm leading-relaxed max-w-[22ch]">
          {siteConfig.descriptor}
        </p>

        {/* Navigation */}
        <nav aria-label="Main navigation">
          <ul className="flex md:flex-col gap-6 md:gap-3">
            {navLinks.map(({ href, label }) => {
              const isActive = href === '/'
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={[
                      'text-sm tracking-wide transition-colors duration-300',
                      isActive
                        ? 'text-near-black'
                        : 'text-warm-gray-600 hover:text-near-black',
                    ].join(' ')}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Copyright — bottom of sidebar on desktop */}
          <p className="hidden md:block text-xs text-warm-gray-400 mt-16">
            &copy; {new Date().getFullYear()} Schneider Haus
          </p>
        </nav>
      </aside>

      {/* ── Right panel ────────────────────────────────────────────────── */}
      <main className="md:ml-[40%] flex-1">

        {/* Hero image — fills viewport height on desktop */}
        <section className="relative h-[65vw] max-h-[90vh] md:h-screen" aria-label="Hero">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-center"
            placeholder="blur"
            blurDataURL={blurDataURL}
          />
        </section>

        {/* Gallery ───────────────────────────────────────────────────── */}
        <section
          aria-label="Selected work"
          className="px-6 md:px-10 py-16 md:py-20"
        >
          <header className="mb-10 md:mb-12">
            <h2 className="font-serif italic text-2xl md:text-3xl text-near-black">
              Selected Work
            </h2>
            <p className="text-xs text-warm-gray-400 tracking-wide mt-1">
              Victoria &amp; Vancouver Island
            </p>
          </header>

          <GalleryGrid images={galleryImages} />
        </section>

        {/* CTA strip */}
        <section
          aria-label="Contact prompt"
          className="border-t border-warm-gray-100 px-6 md:px-10 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <p className="font-serif italic text-xl text-near-black">
              Have a project in mind?
            </p>
            <p className="text-sm text-warm-gray-600 mt-1">
              Every piece starts with a conversation.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-sm tracking-wide text-near-black border-b border-near-black pb-0.5 hover:text-warm-gray-600 hover:border-warm-gray-600 transition-colors duration-300 whitespace-nowrap"
          >
            Get in touch
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </section>

        {/* Mobile-only copyright */}
        <div className="md:hidden border-t border-warm-gray-100 px-6 py-6">
          <p className="text-xs text-warm-gray-400">
            &copy; {new Date().getFullYear()} Schneider Haus
          </p>
        </div>
      </main>
    </div>
  )
}
