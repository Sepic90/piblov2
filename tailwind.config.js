/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // We stick to standard Tailwind colors, but you can add 
        // specific 'brand' colors here later if AC Handymand has a logo color.
        piblo: {
          blue: '#2563EB', // Professional Blue
          dark: '#1E293B', // Slate 800
        }
      }
    },
  },
  plugins: [],
}