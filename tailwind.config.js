/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poster': ['Bebas Neue', 'sans-serif'],
        'anton': ['Anton', 'sans-serif'],
        'oswald': ['Oswald', 'sans-serif'],
        'barlow': ['Barlow Condensed', 'sans-serif'],
      },
    },
  },
  plugins: [],
}