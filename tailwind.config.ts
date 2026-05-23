import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine:    '#5b0000',
        crimson: '#8b0000',
        glow:    '#b30000',
        deep:    '#120000',
        cream:   '#f5e6e6',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans:    ['Montserrat', 'sans-serif'],
        arabic:  ['Tajawal', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
