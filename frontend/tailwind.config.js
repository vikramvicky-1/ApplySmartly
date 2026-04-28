/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        surface: "#FFFFFF",
        card: "#FFFFFF",
        border: "#E2E8F0",
        primary: "#4549D5",
        "primary-hover": "#3639AB",
        "primary-light": "#6D72FF",
        secondary: "#14A0DD",
        "secondary-hover": "#1085B8",
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
        "text-primary": "#0A1A34",
        "text-secondary": "#475569",
        "text-muted": "#94A3B8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px rgba(10, 26, 52, 0.05)",
        glow: "0 0 25px rgba(69, 73, 213, 0.15)",
        subtle: "0 4px 12px rgba(10, 26, 52, 0.03)",
        "hover-card": "0 20px 60px rgba(10, 26, 52, 0.08)",
      },
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        fadeIn: "fadeIn 0.4s ease-in-out",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
