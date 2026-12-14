/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { paper: '#FAF6EE', ink: '#3b2f2a' },
      fontFamily: {
        title: ['"Fraunces"', 'Georgia', 'serif'],
        hand: ['"Patrick Hand"', '"Comic Sans MS"', 'cursive'],
      },
    },
  },
  plugins: [],
};
