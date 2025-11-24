/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00E6FF", // cyan néon
        secondary: "#8B5CF6", // violet néon
        accent: "#F472B6", // rose
        success: "#34D399",
        warning: "#FBBF24",
        danger: "#F87171",
      },
    },
  },
  plugins: [],
};
