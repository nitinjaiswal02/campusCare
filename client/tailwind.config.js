/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EFEDE6",
        paperDim: "#E4E1D6",
        ink: {
          DEFAULT: "#16213E",
          light: "#2C3B60",
          faint: "#6B7592",
        },
        marigold: {
          DEFAULT: "#D98E04",
          dark: "#B37503",
          light: "#F2B94D",
        },
        slate: {
          DEFAULT: "#3E5C76",
          dark: "#2C425A",
        },
        sage: {
          DEFAULT: "#5B7F5E",
          dark: "#43613F",
        },
        rust: {
          DEFAULT: "#A63D40",
          dark: "#832F32",
        },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        ledger: "inset 3px 0 0 0 var(--tw-shadow-color)",
      },
    },
  },
  plugins: [],
};
