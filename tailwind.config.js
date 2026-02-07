/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React files
  ],
  theme: {
    extend: {
      backgroundImage:{
        "image":
        "url('/src/assets/bg.jpg')",
        "left":"url('/src/assets/left.jpg')"}
    },
  },
  plugins: [],
};
