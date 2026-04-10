import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SF Mono",
          "SF Mono Regular",
          "SF Mono Medium",
          "SF Mono SemiBold",
          "SF Mono Bold",
          "SF Mono Heavy",
          "SF Mono Light",
          "SF Mono Thin",
          "SF Mono Ultralight",
        ],
      },
      backgroundImage: {
        "linear-to-r": "linear-gradient(to right, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
