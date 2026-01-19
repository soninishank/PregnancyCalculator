/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#FF8E9E", // Soft Pink
        secondary: "#FFB5C0", // Lighter Pink
        accent: "#7C4DFF", // Soft Purple
        background: "#FFF9FA", // Very Light Pink background
        text: "#4A4A4A",
      },
    },
  },
  plugins: [],
}
