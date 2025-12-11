import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "brand-surface": "#0e0f16",
        "brand-accent": "#4f9cf9",
        "brand-accent-dark": "#2563eb",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top, rgba(79, 156, 249, 0.25), transparent 55%)",
      },
      boxShadow: {
        "soft-glow": "0 30px 80px rgba(15, 23, 42, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
