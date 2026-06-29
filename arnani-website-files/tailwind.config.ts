import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        arnani: {
          ivory: "#FFFDF8",
          pearl: "#F7F0E6",
          champagne: "#EFE3CF",
          gold: "#B98524",
          goldDeep: "#7D5314",
          charcoal: "#17130C",
          ink: "#2C2418",
          slate: "#59605B",
          emerald: "#0E5134"
        }
      },
      boxShadow: {
        premium: "0 24px 70px rgba(23, 19, 12, 0.14)",
        gold: "0 18px 45px rgba(185, 133, 36, 0.22)"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "Avenir Next", "Segoe UI", "Arial", "sans-serif"]
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #8A5D18 0%, #C99633 38%, #F4D989 58%, #A76F1C 100%)",
        "ivory-radial":
          "radial-gradient(circle at 18% 18%, rgba(244, 217, 137, 0.32), transparent 32%), linear-gradient(135deg, #FFFDF8 0%, #F7F0E6 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shine: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shine: "shine 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
