import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fbf8f1",
          100: "#f4eee2",
        },
        leaf: {
          50: "#eef9f1",
          100: "#dcf2e2",
          200: "#bfe6cb",
          500: "#2b7b4f",
          700: "#1f5d3b",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "earth-glow":
          "radial-gradient(circle at 20% 10%, rgba(114, 175, 132, 0.2), transparent 40%), radial-gradient(circle at 88% 16%, rgba(245, 188, 105, 0.22), transparent 36%), radial-gradient(circle at 40% 90%, rgba(179, 212, 188, 0.18), transparent 30%)",
      },
      boxShadow: {
        soft: "0 20px 50px -28px rgba(43, 72, 52, 0.42)",
        card: "0 10px 30px -18px rgba(39, 58, 45, 0.34)",
        neo: "10px 10px 24px rgba(215, 224, 211, 0.9), -10px -10px 24px #ffffff",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "soft-pop": "softPop 0.45s ease-out",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        softPop: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0px) scale(1)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;


