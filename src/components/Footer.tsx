import Link from 'next/link'
import { siteConfig } from '@/data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-warm-gray-100 bg-cream">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/"
          className="font-condensed text-base tracking-widest uppercase text-near-black hover:text-warm-gray-600 transition-colors duration-300"
        >
          Schneider Haus
        </Link>

        <p className="text-xs text-warm-gray-400 text-center">
          Fine Carpentry · {siteConfig.location}
        </p>

        <p className="text-xs text-warm-gray-400">
          &copy; {year} Schneider Haus
        </p>
      </div>
    </footer>
  )
}
