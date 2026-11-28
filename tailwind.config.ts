import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#1B1613",
        walnut: "#6B4A35",
        gold: "#B6976A",
        // Darker gold for text on light backgrounds (AA contrast on ivory)
        "gold-deep": "#7A6237",
        sandstone: "#E8DDCD",
        bone: "#EFE8DD",
        ivory: "#F8F4EE",
        ink: "#1B1613",
        muted: "#6A5C52",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(3rem, 7.2vw, 7.25rem)", { lineHeight: "0.98", letterSpacing: "-0.015em" }],
        "display-sm": ["clamp(2.5rem, 4.6vw, 4.5rem)", { lineHeight: "1.04", letterSpacing: "-0.01em" }],
      },
      letterSpacing: { label: "0.24em" },
      maxWidth: { site: "92rem" },
      transitionTimingFunction: { luxe: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        "slow-zoom": { from: { transform: "scale(1.08)" }, to: { transform: "scale(1)" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "slow-zoom": "slow-zoom 9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-up": "fade-up 1.2s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
