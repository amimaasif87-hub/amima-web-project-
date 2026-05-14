/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        charcoal: "#07070a",
        graphite: "#111118",
        ivory: "#fbf7ef",
        ink: "#17120f",
        clay: "#c4894d",
        violet: "#9d4edd",
        orange: "#ff6b35",
        mist: "rgba(255,255,255,0.08)",
      },
      boxShadow: {
        glow: "0 0 48px rgba(157, 78, 221, 0.32)",
        ember: "0 0 48px rgba(255, 107, 53, 0.28)",
        paper: "0 24px 80px rgba(68, 50, 34, 0.12)",
      },
      backgroundImage: {
        "glass-line": "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))",
        paper: "radial-gradient(circle at 18% 10%, rgba(255,107,53,0.16), transparent 28%), radial-gradient(circle at 82% 18%, rgba(157,78,221,0.12), transparent 25%), linear-gradient(180deg,#fffaf1,#f7efe1 58%,#fffaf5)",
      },
    },
  },
  plugins: [],
};
