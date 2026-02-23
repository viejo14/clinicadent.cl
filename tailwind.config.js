/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0EA5A4',
        secondary: '#1E3A8A',
        accent: '#F59E0B',
        neutral: '#F8FAFC',
      },
      boxShadow: {
        soft: '0 12px 30px -12px rgba(15, 23, 42, 0.25)',
      },
    },
  },
  plugins: [],
}
