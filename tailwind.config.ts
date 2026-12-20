import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1F4D2B",
          50: "#EEF5F0",
          100: "#D5E6D9",
          200: "#ABCDB4",
          300: "#7CB08B",
          400: "#4D8A5F",
          500: "#2C6B3D",
          600: "#1F4D2B",
          700: "#183D22",
          800: "#122E1A",
          900: "#0B1E11",
        },
        leaf: {
          DEFAULT: "#6BAA4F",
          50: "#F2F8EE",
          100: "#DFEFD7",
          200: "#C0E0B1",
          300: "#9BCB85",
          400: "#7FB964",
          500: "#6BAA4F",
          600: "#548A3B",
          700: "#406B2D",
        },
        stonecream: {
          DEFAULT: "#F6F3EC",
          light: "#FAF8F4",
          dark: "#EBE5D8",
          border: "#DDD5C4",
        },
        gold: {
          DEFAULT: "#C5A059",
          light: "#D8B978",
          dark: "#A4813E",
          soft: "#F4ECD9",
        },
        charcoal: {
          DEFAULT: "#1E2420",
          muted: "#4A544D",
          light: "#6D7870",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(31, 77, 43, 0.08)",
        card: "0 14px 40px -12px rgba(30, 36, 32, 0.10)",
        gold: "0 10px 25px -8px rgba(197, 160, 89, 0.45)",
      },
      keyframes: {
        "ken-burns": {
          "0%": { transform: "scale(1) translate3d(0, 0, 0)" },
          "100%": { transform: "scale(1.08) translate3d(-1%, -1%, 0)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "ken-burns": "ken-burns 18s ease-in-out infinite alternate",
        "fade-up": "fade-up 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
