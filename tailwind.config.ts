import type { Config } from 'tailwindcss'
const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      container: { center: true, padding: '1rem' },
      colors: {
        accent: {
          DEFAULT: '#3B82F6', // blue-500
          fg: '#0B1220'
        }
      }
    }
  },
  plugins: [],
}
export default config 