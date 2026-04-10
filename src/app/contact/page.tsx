import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import { siteConfig } from '@/data/content'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start your custom carpentry project with Schneider Haus in Victoria, BC. Reach out to discuss bespoke furniture, cabinetry, or millwork for your home on Vancouver Island.',
  openGraph: {
    title: 'Contact | Schneider Haus | Custom Carpentry Victoria, BC',
    description:
      'Enquire about a custom furniture or cabinetry project with Schneider Haus, Victoria BC.',
    url: 'https://schneiderhaus.ca/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <Nav activePath="/contact" />

      <main className="pt-16 min-h-screen flex flex-col">
        <div className="flex-1 max-w-2xl mx-auto w-full px-6 sm:px-10 py-16 md:py-24">

          {/* Page header */}
          <header className="mb-12 md:mb-16">
            <h1 className="font-condensed font-medium text-4xl sm:text-5xl tracking-widest uppercase text-near-black">
              Contact
            </h1>
            <p className="font-serif italic text-warm-gray-600 text-xl mt-3 leading-snug">
              Begin a conversation.
            </p>
            <p className="text-sm text-warm-gray-600 mt-4 leading-relaxed max-w-[45ch]">
              Every project starts by understanding what you need and what&apos;s
              possible. I&apos;ll typically reply within a couple of days.
            </p>
          </header>

          {/* Direct contact info */}
          <div className="flex flex-col gap-2 mb-14">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="block w-4 h-px bg-warm-gray-400 flex-none"
              />
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm text-near-black hover:text-warm-gray-600 transition-colors duration-300 underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </div>

            {siteConfig.phone && (
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="block w-4 h-px bg-warm-gray-400 flex-none"
                />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                  className="text-sm text-near-black hover:text-warm-gray-600 transition-colors duration-300"
                >
                  {siteConfig.phone}
                </a>
              </div>
            )}
          </div>

          {/* Thin divider */}
          <div className="border-t border-warm-gray-100 mb-14" />

          {/* Contact form */}
          {/*
            TODO before launch:
            1. Sign up at formspree.io
            2. Create a new form (set allowed origin to your domain)
            3. Replace 'REPLACE_WITH_FORMSPREE_ID' in src/data/content.ts
               with your form ID (looks like 'xpwzabcd')
          */}
          <ContactForm />

          {/* Location note */}
          <p className="text-xs text-warm-gray-400 mt-16 leading-relaxed">
            Schneider Haus &middot; Victoria, BC &middot; Serving Greater Victoria
            &amp; Vancouver Island
          </p>
        </div>
      </main>

      <Footer />
    </>
  )
}
