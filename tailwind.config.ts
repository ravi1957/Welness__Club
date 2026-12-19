import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0a0a0b", card: "#141416", soft: "#101012" },
        brand: { DEFAULT: "#ff4d1a", light: "#ff6a3d", dark: "#d63a0e" },
        gold: "#ffb02e",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slide: { to: { transform: "translateX(-50%)" } },
        zoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        rise: "rise .8s cubic-bezier(.2,.7,.2,1) both",
        slide: "slide 30s linear infinite",
        zoom: "zoom 18s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
export default config;
