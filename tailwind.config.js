/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#060b16',
          100: '#0b1220',
          200: '#111827',
          300: '#1f2937',
          400: '#334155',
        },
        sage: {
          50: '#102118',
          100: '#163124',
          200: '#214d39',
          300: '#2f6b4c',
          400: '#3d8b61',
          500: '#4ade80',
          600: '#7dd3a8',
          700: '#b7f0cc',
        },
        peach: {
          50: '#1f1612',
          100: '#2e2018',
          200: '#4a2d1b',
          300: '#7a3f20',
          400: '#b25b2e',
          500: '#fb923c',
        },
        lavender: {
          50: '#171225',
          100: '#23193a',
          200: '#35285a',
          300: '#5d4687',
          400: '#8b72bd',
        },
        sky: {
          50: '#0f172a',
          100: '#17243a',
          200: '#223a51',
          300: '#2f5675',
          400: '#4b7da3',
        },
        mint: {
          50: '#0d1b17',
          100: '#142d24',
          200: '#21463a',
          300: '#2f6a4d',
          400: '#45a06d',
        },
        butter: {
          50: '#20170a',
          100: '#35240d',
          200: '#5b3a0f',
          300: '#8a5d16',
          400: '#c08a2f',
        },
        ink: {
          DEFAULT: '#f8fafc',
          light: '#e2e8f0',
          muted: '#cbd5e1',
          subtle: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif']
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(0, 0, 0, 0.03), 0 1px 4px -1px rgba(0, 0, 0, 0.02)',
        'soft-md': '0 8px 24px -4px rgba(0, 0, 0, 0.04), 0 2px 8px -2px rgba(0, 0, 0, 0.02)',
        'soft-lg': '0 16px 36px -6px rgba(0, 0, 0, 0.05), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'floating': '0 20px 40px -12px rgba(26, 34, 28, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      }
    },
  },
  plugins: [],
}
