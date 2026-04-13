


/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderColor: {
        primary: 'rgb(85, 81, 255)',   // fixed
        secondary: '#2b2d77',
      },
      fontFamily: {
        'hero-font': ['Sriracha'],     // fixed format
      },
    },
  },
  plugins: [],
};