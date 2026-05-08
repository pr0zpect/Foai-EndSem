/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mission: {
          bg: '#f8f1e7',
          card: '#fffcf9',
          border: '#e5e1d8',
          text: '#2d2d2d',
          muted: '#7c7c7c',
          blue: '#337ab7',
          red: '#d9534f',
        },
        primary: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#ced9fd',
          300: '#a3b5fb',
          400: '#7289f7',
          500: '#4a5cf0',
          600: '#343ce4',
          700: '#2a2fcd',
          800: '#2729a6',
          900: '#242784',
          950: '#15164e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
