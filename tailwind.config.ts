import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07080B",
        panel: "#0E1015",
        panel2: "#131620",
        line: "#1C1F26",
        text: {
          DEFAULT: "#F5F6F7",
          muted: "#8B909B",
          faint: "#5A5F6B",
        },
        volt: {
          DEFAULT: "#B4FF39",
          dim: "#8FCC2E",
          glow: "#D4FF8A",
        },
        ion: {
          DEFAULT: "#4D7CFF",
          dim: "#3A5FCC",
          glow: "#8FA8FF",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        sm: "4px",
        md: "12px",
        lg: "20px",
        pill: "999px",
      },
      spacing: {
        "section-y": "120px",
        "section-y-mobile": "64px",
      },
      keyframes: {
        "current-flow": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "current-flow": "current-flow 3.5s ease-in-out infinite",
        "fade-up": "fade-up 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
