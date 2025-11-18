import defaultTheme from "tailwindcss/defaultTheme";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          50: "#f4f2ff",
          100: "#e7e5ff",
          200: "#cfc9ff",
          300: "#b0a5ff",
          400: "#8b7bff",
          500: "#6b5cff",
          600: "#4937f0",
          700: "#3425c2",
          800: "#27209a",
          900: "#1d1a75",
        },
        dusk: {
          50: "#f7f7ff",
          100: "#e9ecff",
          200: "#d7def7",
          300: "#b4c1e8",
          400: "#7f95cd",
          500: "#4f6faf",
          600: "#395796",
          700: "#2e457c",
          800: "#263a65",
          900: "#1f2f53",
        },
      },
    },
  },
  plugins: [],
};

export default config;
