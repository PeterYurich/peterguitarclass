/** @type {import('tailwindcss').Config} */
// Tailwind CSS v3.4.17 — same version as the old cdn.tailwindcss.com script.
// Build: npm run build:css  (see README.md)
module.exports = {
  content: [
    './**/*.html',
    './**/*.js',
    '!./node_modules/**',
    '!./tailwind.config.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        wood: {
          950: '#120C08',
          900: '#1C130D',
          850: '#241810',
          800: '#2E1F15',
          700: '#463020',
          600: '#63442D',
          200: '#E8DDD1',
          100: '#F4EDE4',
          50: '#FAF6F0',
        },
        ember: {
          400: '#FBBF24',
          500: '#D97706',
          600: '#B45309',
          700: '#92400E',
        },
      },
    },
  },
  plugins: [],
};
