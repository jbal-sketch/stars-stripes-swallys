import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'scottish-navy': '#004B91',
        'beer-gold': '#FFD700',
        'spotify-green': '#1DB954',
      },
    },
  },
  plugins: [],
}
export default config

