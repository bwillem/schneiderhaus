import type { Metadata } from 'next'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { aboutContent, siteConfig } from '@/data/content'
import { blurDataURL } from '@/lib/image'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet the craftsman behind Schneider Haus — fine carpentry and bespoke woodwork rooted in Victoria, BC. Custom cabinetry, furniture, and millwork built to last generations.',
  openGraph: {
    title: 'About | Schneider Haus Fine Carpentry | Victoria, BC',
    description:
      'Handcrafted furniture, custom cabinetry, and architectural millwork. Based in Victoria, BC.',
    url: 'https://schneiderhaus.ca/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <Nav activePath="/about" />

      <main className="pt-16">

        {/* Page header */}
        <header className="px-6 sm:px-10 md:px-16 pt-16 pb-10 md:pt-20 md:pb-12 max-w-7xl mx-auto">
          <h1 className="font-condensed font-medium text-4xl sm:text-5xl tracking-widest uppercase text-near-black">
            About
          </h1>
          <p className="font-serif italic text-warm-gray-600 text-lg mt-2">
            The craftsman behind the work
          </p>
        </header>

        {/* Divider */}
        <div className="border-t border-warm-gray-100" />

        {/* Content — portrait + bio */}
        <section
          aria-label="About the craftsman"
          className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-14 md:py-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 lg:gap-24 items-start">

            {/* Portrait */}
            <div className="md:col-span-2">
              <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-[580px] overflow-hidden">
                <Image
                  src={aboutContent.portrait.src}
                  alt={aboutContent.portrait.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                />
              </div>
            </div>

            {/* Bio + specialties */}
            <div className="md:col-span-3 flex flex-col gap-8 md:pt-2">

              {/* Name */}
              <div>
                <h2 className="font-condensed font-medium text-2xl tracking-widest uppercase text-near-black">
                  {/* TODO: replace with actual name */}
                  {aboutContent.craftsmanName}
                </h2>
                <p className="font-serif italic text-warm-gray-600 text-base mt-0.5">
                  {siteConfig.tagline} · {siteConfig.location}
                </p>
              </div>

              {/* Bio paragraphs */}
              <div className="space-y-5">
                {aboutContent.bio.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm md:text-base text-warm-gray-800 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Thin rule */}
              <div className="border-t border-warm-gray-100" />

              {/* Specialties */}
              <div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-warm-gray-400 mb-5">
                  Specialties
                </h3>
                <ul className="space-y-2.5">
                  {aboutContent.specialties.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-near-black"
                    >
                      {/* Decorative dash */}
                      <span
                        aria-hidden="true"
                        className="block w-4 h-px bg-warm-gray-400 flex-none"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="pt-2">
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-3 text-sm tracking-wide text-near-black border-b border-near-black pb-0.5 hover:text-warm-gray-600 hover:border-warm-gray-600 transition-colors duration-300"
                >
                  Start a project
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Service area note */}
        <section
          aria-label="Service area"
          className="border-t border-warm-gray-100 bg-bone"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-serif italic text-near-black text-lg">
                Based in Victoria, BC.
              </p>
              <p className="text-sm text-warm-gray-600 mt-1">
                Serving clients across Greater Victoria and Vancouver Island.
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-warm-gray-600 hover:text-near-black transition-colors duration-300 underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
