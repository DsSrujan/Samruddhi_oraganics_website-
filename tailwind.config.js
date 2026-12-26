/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F3EEE8',
        teal: {
          DEFAULT: '#17645F',
          dark: '#0F4541',
          light: '#207D77',
        },
        coral: {
          DEFAULT: '#FF6845',
          hover: '#E85635',
        },
        ink: '#142220',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
