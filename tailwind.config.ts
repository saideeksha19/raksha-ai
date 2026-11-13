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
        ivory: "#FAF8F2",
        cream: {
          50: "#FDFBF6",
          100: "#F6F0E3",
          200: "#EFE7D6",
          300: "#E9DFC9",
        },
        sage: {
          50: "#EEF4EF",
          100: "#DDEBE1",
          200: "#C6DCCD",
          300: "#A9C9B3",
          400: "#89B398",
          500: "#6B9B7A",
          600: "#578264",
          700: "#456A51",
          800: "#375440",
          900: "#2C4434",
        },
        coral: {
          50: "#FDF1EF",
          100: "#FBE0DC",
          200: "#F5C4BD",
          300: "#EEA79D",
          400: "#E8877A",
          500: "#DD6E5F",
          600: "#C25546",
          700: "#9E4236",
        },
        ink: {
          DEFAULT: "#29332E",
          muted: "#4A5750",
          soft: "#6E7B73",
        },
        line: {
          DEFAULT: "#E8E2D3",
          strong: "#D9D1BE",
        },
        // Legacy dark-theme token names, remapped to the light reference palette
        // so existing utilities keep working without a class-by-class rewrite.
        navy: {
          950: "#FAF8F2",
          900: "#FFFFFF",
          800: "#FDFBF6",
          700: "#EFE7D6",
        },
        emergency: {
          DEFAULT: "#D94343",
          light: "#E4595B",
          muted: "#F7E1E1",
        },
      },
      boxShadow: {
        soft: "0 12px 32px rgba(41, 51, 46, 0.08)",
        card: "0 2px 8px rgba(41, 51, 46, 0.04)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
