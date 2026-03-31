import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f9ff",
          100: "#eaf2ff",
          200: "#d7e7ff",
          300: "#b8d3ff",
          400: "#8cb5ff",
          500: "#5f94ff",
          600: "#3d76f6",
          700: "#2d5edb",
          800: "#274db1",
          900: "#26458b"
        },
        surface: {
          50: "#f5f6f7",
          100: "#17181a",
          200: "#202226",
          300: "#2a2d32",
          800: "#111214",
          900: "#0b0c0f"
        }
      },
      boxShadow: {
        card: "0 10px 30px -18px rgba(0, 0, 0, 0.55)",
        glow: "0 0 0 3px rgba(140, 181, 255, 0.2)"
      }
    },
  },
  plugins: [],
};

export default config;
