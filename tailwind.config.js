/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0D1117',
          light: '#3D4451',
          lighter: '#8B929E',
        },
        brand: {
          teal: '#009B8D',
          'teal-d': '#007A6F',
          'teal-l': '#00C9B8',
          'teal-pale': '#EAF7F6',
          'teal-pale2': '#D0F0ED',
        },
        sand: '#F9F6F2',
        gold: {
          DEFAULT: '#E8A020',
          pale: '#FEF4E3',
        },
        coral: '#E85D4A',
        success: '#10B981',
        border: {
          DEFAULT: '#EAECEF',
          dark: '#D0D4DA',
        }
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,.06),0 4px 12px rgba(0,0,0,.04)',
        DEFAULT: '0 4px 20px rgba(0,0,0,.08),0 1px 4px rgba(0,0,0,.04)',
        lg: '0 16px 48px rgba(0,0,0,.12)',
        xl: '0 32px 80px rgba(0,0,0,.16)',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
      }
    },
  },
  plugins: [],
}
