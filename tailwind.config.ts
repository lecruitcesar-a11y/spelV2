import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#edfaf4', 100: '#d3f3e4', 200: '#a9e7cb',
          300: '#72d4ab', 400: '#3bba87', 500: '#1a9e6e',
          600: '#0f7d56', 700: '#0c6446', 800: '#0a4f37',
          900: '#08402c', 950: '#042218',
        },
        slate: {
          50:  '#f5f6f7', 100: '#eaecee', 200: '#d0d4d9',
          300: '#adb4bc', 400: '#818d99', 500: '#5f6b77',
          600: '#4a5561', 700: '#3a434d', 800: '#2a3138',
          900: '#1c2228', 950: '#13181d',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: { sm: '6px', md: '10px', lg: '14px', xl: '20px', '2xl': '28px' },
      boxShadow: {
        card:       '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover':'0 4px 16px rgba(0,0,0,0.10), 0 2px 4px rgba(0,0,0,0.06)',
        modal:      '0 20px 60px rgba(0,0,0,0.18)',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { from: { opacity: '0', transform: 'scale(0.96)' }, to: { opacity: '1', transform: 'scale(1)' } },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'scale-in': 'scaleIn 0.15s ease-out',
      },
    },
  },
  plugins: [],
}
export default config
