/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf6ee',
          100: '#f9e8cc',
          200: '#f2cc93',
          300: '#eaab55',
          400: '#e4902e',
          500: '#de7318',
          600: '#c45512',
          700: '#a33d13',
          800: '#843117',
          900: '#6c2a15',
        },
      },
    },
  },
  plugins: [],
};
