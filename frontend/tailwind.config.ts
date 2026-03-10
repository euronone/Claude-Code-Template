import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: "#0a66c2",
          "blue-hover": "#004182",
          "blue-light": "#d0e8ff",
          "blue-bg": "#eef3f8",
          green: "#057642",
          orange: "#b24020",
          red: "#cc1016",
          black: "#191919",
          "gray-90": "#313335",
          "gray-70": "#666666",
          "gray-50": "#999999",
          "gray-30": "#cccccc",
          "gray-20": "#e0e0e0",
          "gray-10": "#f3f2ef",
          white: "#ffffff",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 0 0 1px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05)",
        "card-hover":
          "0 0 0 1px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.12)",
        dropdown: "0 4px 12px rgba(0,0,0,0.15)",
        modal: "0 8px 24px rgba(0,0,0,0.2)",
      },
      borderRadius: {
        card: "8px",
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-in": "slideIn 0.2s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
