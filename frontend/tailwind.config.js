/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './pages/**/*.{ts,tsx}', './data/**/*.{ts,tsx}', './services/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        jitsin: {
          red: '#800000',
          deepred: '#5c0000',
          crimson: '#9b111e',
          gold: '#D4AF37',
          lightgold: '#F5E6AB',
          dark: '#1C1917',
          navy: '#0f172a',
          blue: '#1f4e9c',
          deepblue: '#14316b',
          lightblue: '#e8eff9',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        display: ['Cinzel', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
