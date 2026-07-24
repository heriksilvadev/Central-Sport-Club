/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        club: {
          red: '#C1121F',
          yellow: '#F5B301',
          dark: '#0F172A',
          gray: '#64748B',
          light: '#F8FAFC',
        },
      },
    },
  },
  plugins: [],
}

