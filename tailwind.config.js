/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    './node_modules/preline/preline.js',
  ],
  // enable dark mode via class strategy
  darkMode: 'class',

  theme: {
    extend: {},
  },
  plugins: [
    require('preline/plugin'),
  ],
}

