/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#E6ECF5',
          100: '#C2D0E8',
          200: '#8FADD4',
          DEFAULT: '#003366',
          600: '#002952',
          700: '#002244',
        },
        eco: {
          DEFAULT: '#4CAF50',
          dark: '#43A047',
          light: '#E8F5E9',
        },
      },
    },
  },
}
