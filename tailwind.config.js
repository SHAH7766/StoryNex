/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#161711', soft: '#23251c', line: '#3a3d30' },
        cream: { DEFAULT: '#f7f5ef', deep: '#ebe7db', line: '#dcd7c8' },
        lime: { DEFAULT: '#c9f15d', deep: '#b4de42' },
        muted: { DEFAULT: '#5b5d51', dark: '#b9bbaa' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '1.25rem' },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
}
