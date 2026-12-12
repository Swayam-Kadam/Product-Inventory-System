/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          500: "#0d9488",
          600: "#0f766e",
          700: "#115e59",
          800: "#134e4a",
        },
        slateink: {
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', "Segoe UI", "sans-serif"],
        display: ['"Space Grotesk"', "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};
