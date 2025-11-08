/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f9f3',
          100: '#e8f3e6',
          200: '#d1e7cd',
          300: '#a8d49f',
          400: '#7bc16b',
          500: '#5FAE45',
          600: '#4d8f37',
          700: '#3f732d',
          800: '#355c26',
          900: '#2d4c21',
        },
        fcat: {
          primary: '#5FAE45',
          light: '#7bc16b',
          dark: '#4d8f37',
        }
      },
      fontFamily: {
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}