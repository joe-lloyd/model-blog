import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pitch: "var(--pitch)",
        haze: "var(--haze)",
        bone: "var(--bone)",
        stone: "var(--stone)",
      },
      fontFamily: {
        display: "var(--font-display)",
        text: "var(--font-text)",
      },
      spacing: { gutter: "var(--gutter)" },
    },
  },
  plugins: [],
} satisfies Config;
