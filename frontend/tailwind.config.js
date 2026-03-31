/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',  // This is CRITICAL - enables class-based dark mode
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
