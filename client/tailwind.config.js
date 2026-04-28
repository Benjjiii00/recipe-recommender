// Tailwind CSS configuration - warm amber/orange palette
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // FlavorTown brand colors
        bg: "#FFFBF5",
        accent: "#EF9F27",
        cta: "#E24B4A",
        text: "#2C2C2A",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        dmsans: ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
      },
    },
  },
  plugins: [],
}
