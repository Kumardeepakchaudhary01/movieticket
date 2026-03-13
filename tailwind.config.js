/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bms: {
          bg: '#F2F5F9',       // very light gray/blue background
          card: '#FFFFFF',     // white card
          red: '#F84464',      // BMS Red/Pink 
          redHover: '#E53955',
          textDark: '#1C1C1C', // dark text for light mode
          textGray: '#666666'
        }
      }
    },
  },
  plugins: [],
}
