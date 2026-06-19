/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#E9DEC6",
        "cream-deep": "#DECDAF",
        ink: "#1A1611",
        "ink-soft": "#4A4339",
        clay: "#B5654A",
        "clay-soft": "#C97D5E",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        sans: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
}
