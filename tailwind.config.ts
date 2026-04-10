import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F7',
        bone: '#F2EEE9',
        'warm-gray': {
          100: '#E8E4DF',
          200: '#D4CFC9',
          400: '#B5AFA9',
          600: '#6B6560',
          800: '#3D3A37',
        },
        'near-black': '#1A1917',
        'near-dark': '#2A2825',
      },
      fontFamily: {
        condensed: ['var(--font-barlow-condensed)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--font-cormorant)', ...defaultTheme.fontFamily.serif],
        sans: ['var(--font-inter)', ...defaultTheme.fontFamily.sans],
      },
      letterSpacing: {
        widest: '0.25em',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
}

export default config
