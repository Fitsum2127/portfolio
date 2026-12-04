/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        primary: "rgb(var(--primary) / <alpha-value>)",
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        hot: "rgb(var(--hot) / <alpha-value>)",
      },
      fontFamily: {
        heading: ["Righteous", "sans-serif"],
        display: ["Outfit", "sans-serif"],
        neon: ["Orbitron", "sans-serif"],
        body: ["Poppins", "sans-serif"],
      },
      keyframes: {
        gradient: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        gradient: "gradient 5s ease infinite",
        float: "float 6s ease-in-out infinite",
        glow: "pulseGlow 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};