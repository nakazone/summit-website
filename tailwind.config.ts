import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1c1c1f',
          50: '#f5f5f6',
          100: '#e4e4e6',
          200: '#c7c7cb',
          300: '#a3a3a9',
          400: '#6b6b72',
          500: '#1c1c1f',
          600: '#141416',
          700: '#0e0e10',
          800: '#08080a',
          900: '#030303',
        },
        secondary: {
          DEFAULT: '#d6c4a8',
          50: '#faf7f2',
          100: '#f0e8dc',
          200: '#e4d6c4',
          300: '#d6c4a8',
          400: '#c4b092',
          500: '#d6c4a8',
          600: '#c4b092',
          700: '#b09a7a',
          800: '#9c8568',
          900: '#836f56',
        },
        text: {
          dark: '#151517',
          light: '#4a5568',
          muted: '#718096',
        },
        bg: {
          light: '#f7f8fc',
          white: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
}
export default config
