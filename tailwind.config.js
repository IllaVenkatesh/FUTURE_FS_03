/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37',
        ink: '#0B0B0B',
        smoke: '#111111',
        cream: '#F5F5F5',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(212, 175, 55, 0.22)',
      },
    },
  },
  plugins: [],
};
