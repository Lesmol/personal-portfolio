import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        card: "var(--color-card)",
        figure: "var(--color-figure)",
        line: "var(--color-line)",
        "line-strong": "var(--color-line-strong)",
        text: "var(--color-text)",
        body: "var(--color-body)",
        soft: "var(--color-soft)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
        "accent-button": "var(--color-accent-button)",
        "accent-button-hover": "var(--color-accent-button-hover)",
        "on-accent": "var(--color-on-accent)",
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "Georgia", "serif"],
        sans: ["var(--font-plex-sans)", "Helvetica Neue", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        content: "1120px",
        article: "760px",
      },
    },
  },
  plugins: [],
} satisfies Config;
