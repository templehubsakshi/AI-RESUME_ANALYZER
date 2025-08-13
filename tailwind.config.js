/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", // your app folder
    "./public/index.html",        // optional, if you have static HTML
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("tw-animate-css"), // animation plugin
  ],
};
