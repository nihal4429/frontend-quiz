/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "ui-serif", "Georgia", "serif"],
        sans: ["system-ui", "ui-sans-serif", "Helvetica", "Arial", "sans-serif"],
        hand: ["'Patrick Hand'", "ui-rounded", "system-ui"]
      },
      colors: {
        "quiz-sky-light": "#e6f7ff",
        "quiz-sky-medium": "#c4e4ff",
        "quiz-sky-deep": "#88c5ff",
        "quiz-card": "#f4fdff",
        "quiz-title-dark": "#174862",
        "quiz-title-mid": "#1d6a8d",
        "quiz-title-light": "#2b8fc3"
      },
      boxShadow: {
        quizOuter: "0 30px 80px rgba(15, 23, 42, 0.26)",
        quizInner: "0 18px 40px rgba(148, 163, 184, 0.25)"
      }
    }
  },
  plugins: []
};
