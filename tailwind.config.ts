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
        primary: {
          DEFAULT: '#0c1e3a',
          light: '#1a3a5c',
          dark: '#070f1f',
        },
        secondary: {
          DEFAULT: '#c0392b',
          hover: '#a93226',
        },
        accent: {
          DEFAULT: '#e67e22',
          light: '#f39c12',
        },
        success: '#27ae60',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'lg': '20px',
        'xl': '28px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(0,0,0,0.06)',
        'DEFAULT': '0 4px 20px rgba(0,0,0,0.08)',
        'md': '0 8px 30px rgba(0,0,0,0.12)',
        'lg': '0 20px 60px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
export default config
