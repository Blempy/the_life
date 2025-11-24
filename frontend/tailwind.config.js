/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        secondary: "#0EA5E9",
        accent: "#22D3EE",
        success: "#16A34A",
        warning: "#FACC15",
        danger: "#EF4444",
      },
    },
  },
  plugins: [],
};
