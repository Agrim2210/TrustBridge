/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tb: {
          bg: '#FFFFFF',
          'bg-secondary': '#F0F9FF',
          'soft-blue': '#E0F2FE',
          'accent-blue': '#BAE6FD',
          primary: '#0284C7',
          'primary-hover': '#0369A1',
          heading: '#0F172A',
          body: '#475569',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(2, 132, 199, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        card: '0 10px 30px -5px rgba(2, 132, 199, 0.08), 0 4px 12px -4px rgba(15, 23, 42, 0.03)',
      },
    },
  },
  plugins: [],
};
