// Nav — used on /about and /contact.
// The homepage has its own integrated sidebar navigation.

import Link from 'next/link'

interface NavProps {
  activePath?: string
}

const links = [
  { href: '/', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav({ activePath }: NavProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-warm-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-condensed text-xl tracking-widest uppercase text-near-black hover:text-warm-gray-600 transition-colors duration-300"
        >
          Schneider Haus
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-8">
            {links.map(({ href, label }) => {
              const isActive = activePath === href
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
        </nav>
      </div>
    </header>
  )
}
