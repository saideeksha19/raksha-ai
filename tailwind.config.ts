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
        navy: {
          950: "#060a14",
          900: "#0b1220",
          800: "#111827",
          700: "#1f2937",
        },
        emergency: {
          DEFAULT: "#b5121b",
          light: "#d92d3a",
          muted: "#7f1d1d",
        },
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
