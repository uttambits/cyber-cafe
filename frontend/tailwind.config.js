/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // extend: {
    //   fontFamily: {
    //     sans: ["Syne", "system-ui", "sans-serif"],
    //     signature: ['"Dancing Script"', "cursive"],
    //     mono: ["JetBrains Mono", "monospace"],
    //     display: ["Syne", "sans-serif"],
    //   },
    extend: {
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        signature: ['"Dancing Script"', "cursive"],
        mono: ["Poppins", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },

      appName: "Shaurya eServices",
      colors: {
        brand: {
          50: "#e5f5ff",
          100: "#ccebff",
          200: "#99d8ff",
          300: "#66c4ff",
          400: "#33b1ff",
          500: "#0299f6",
          600: "#007ecc",
          700: "#005e99",
          800: "#003f66",
          900: "#001f33",
          950: "#001624",
          // 50: "#edf5fc",
          // 100: "#cce9ff",
          // 200: "#99d3ff",
          // 300: "#66bdff",
          // 400: "#33a7ff",
          // 500: "#0282e4",
          // 600: "#0074cc",
          // 700: "#005799",
          // 800: "#003a66",
          // 900: "#001d33",
          // 950: "#001424",
        },
        surface: {
          50: "#f8fafc",
          100: "#f1f5f9",
          150: "#f4f6f7",
          200: "#e2e8f0",
          300: "#c6d2e1",
          400: "#9ca9b5",
          500: "#83888f",
          600: "#1e293b",
          700: "#1e293b",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        accent: {
          110: "#e4e4e4",
          120: "#989898",
          130: "#565656",

          210: "#f7dbb5ff",
          220: "#dc9d45ff",
          230: "#BA7517",

          310: "#ffeeee",
          320: "#fb923c",
          330: "#d20505",

          410: "#E24B4A",
          420: "#E24B4A",
          430: "#E24B4A",

          510: "#b9f5e2ff",
          520: "#1D9E75",
          530: "#1D9E75",

          610: "#bdb8f4ff",
          620: "#7F77DD",
          630: "#7F77DD",

          710: "#bfdbf6ff",
          720: "#185FA5",
          730: "#0757a7",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        brand: "0 4px 24px -4px rgba(14, 165, 233, 0.3)",
        card: "0 2px 12px -2px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};
