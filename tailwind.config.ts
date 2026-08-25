import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core neutrals
        ink: "#0A0F1E",
        graphite: "#1F2937",
        muted: "#64748B",
        soft: "#94A3B8",
        line: "#E5E7EB",
        "line-soft": "#F1F5F9",

        // Surface tones (cream + white palette)
        surface: "#FFFFFF",
        "surface-soft": "#FAFAF9",
        "surface-warm": "#FEF7EE",
        "surface-mint": "#ECFDF5",
        "surface-indigo": "#EEF2FF",
        "surface-lilac": "#F5F3FF",
        "surface-sky": "#EFF6FF",
        "surface-blush": "#FFF1F2",

        // Brand — orange (matches logo mark)
        brand: {
          DEFAULT: "#EA580C",
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
          ink: "#0B1020",
        },

        // Accent — creator warmth
        accent: {
          DEFAULT: "#F97316",
          50: "#FFF7ED",
          100: "#FFEDD5",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
        },

        // Semantic
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 7vw, 5.75rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-xl": ["clamp(2.5rem, 5.5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 4px 12px rgba(15,23,42,0.05)",
        "card-lg": "0 4px 16px rgba(15,23,42,0.06), 0 20px 48px rgba(15,23,42,0.08)",
        pill: "0 6px 24px rgba(15,23,42,0.08)",
        pop: "0 20px 60px rgba(234,88,12,0.22)",
        "focus-brand": "0 0 0 4px rgba(234,88,12,0.20)",
      },
      borderRadius: {
        pill: "9999px",
        xl2: "20px",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)",
        "brand-gradient":
          "linear-gradient(135deg, #FB923C 0%, #EA580C 55%, #145762 100%)",
        "hero-radial":
          "radial-gradient(1200px 600px at 50% -100px, rgba(234,88,12,0.20), transparent 60%), radial-gradient(800px 500px at 90% 10%, rgba(20,87,98,0.14), transparent 60%)",
      },
      backgroundSize: {
        "grid-lg": "56px 56px",
      },
      animation: {
        "marquee": "marquee 40s linear infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
