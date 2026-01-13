/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // You can add custom colors here if you want to match your brand
      colors: {
        slate: {
          950: '#020617',
        }
      }
    },
  },
  plugins: [],
}