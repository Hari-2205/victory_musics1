module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        slideDown: "slideDown 0.5s ease-out forwards",
        hoverGlow: "hoverGlow 1s ease-in-out infinite",
        fadeIn: "fadeIn 0.8s ease-out forwards",
        zoomIn: "zoomIn 0.5s ease-out forwards",
        bounce: "bounce 1s infinite",
        spinSlow: "spinSlow 3s linear infinite",
        scaleUp: "scaleUp 0.5s ease-in-out forwards",
        rotateIn: "rotateIn 0.7s ease-out forwards",
      },
      keyframes: {
        slideDown: {
          "0%": { transform: "translateY(-50%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        hoverGlow: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)" },
          "50%": { boxShadow: "0 0 20px rgba(59, 130, 246, 0.7)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        zoomIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scaleUp: {
          "0%": { transform: "scale(0.8)", opacity: "0.5" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        rotateIn: {
          "0%": { transform: "rotate(-45deg)", opacity: "0" },
          "100%": { transform: "rotate(0deg)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
