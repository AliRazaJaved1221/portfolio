/** @type {import('tailwindcss').Config} */
// Colors come from CSS variables in src/index.css, so the whole palette
// can be changed in one place.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "2rem", lg: "2.5rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1200px" },
    },
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        paper: v("paper"),
        cream: v("cream"),
        sand: v("sand"),
        ink: v("ink"),
        muted: v("muted"),
        accent: v("accent"),
        "accent-soft": v("accent-soft"),
        sky: v("sky"),
        line: v("line"),
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #7c3aed 0%, #6366f1 50%, #0ea5e9 100%)",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 30px -16px rgba(0,0,0,0.6)",
        lift: "0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 48px -20px rgba(0,0,0,0.75)",
        polaroid: "0 18px 40px -18px rgba(0,0,0,0.8)",
        sticker: "0 1px 0 rgba(255,255,255,0.06) inset, 0 8px 18px -10px rgba(0,0,0,0.7)",
        glow: "0 10px 30px -8px rgba(99,102,241,0.45)",
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
