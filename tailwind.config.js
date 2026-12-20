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
        display: ["'Bricolage Grotesque'", "'DM Sans'", "sans-serif"],
        sans: ["'DM Sans'", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      colors: {
        paper: v("paper"),
        cream: v("cream"),
        sand: v("sand"),
        ink: v("ink"),
        muted: v("muted"),
        accent: v("accent"),
        "accent-soft": v("accent-soft"),
        line: v("line"),
      },
      boxShadow: {
        card: "0 1px 2px rgba(60,40,20,0.06), 0 10px 30px -12px rgba(60,40,20,0.18)",
        lift: "0 2px 4px rgba(60,40,20,0.08), 0 24px 48px -18px rgba(60,40,20,0.28)",
        polaroid: "0 2px 3px rgba(60,40,20,0.10), 0 18px 34px -14px rgba(60,40,20,0.35)",
        sticker: "0 1px 0 rgba(255,255,255,0.7) inset, 0 6px 14px -6px rgba(60,40,20,0.30)",
      },
      keyframes: {
        loaderBar: { "0%": { transform: "scaleX(0)" }, "100%": { transform: "scaleX(1)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        wave: { "0%,60%,100%": { transform: "rotate(0deg)" }, "15%,45%": { transform: "rotate(16deg)" }, "30%": { transform: "rotate(-8deg)" } },
      },
      animation: {
        "loader-bar": "loaderBar 1.1s cubic-bezier(0.65,0,0.35,1) forwards",
        floaty: "floaty 4s ease-in-out infinite",
        wave: "wave 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
