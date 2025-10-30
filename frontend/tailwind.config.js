/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f9f5eb',
          100: '#f2f7f2',
          200: '#e8f5e9',
          300: '#9dc183',
          400: '#8fcb81',
          500: '#3d6b35',
          600: '#2d5027',
          700: '#1e3a1c',
        },
        ayur: {
          green: '#9DC183',
          beige: '#F9F5EB',
          brown: '#4B3F30',
          lightgreen: '#F2F7F2',
          darkgreen: '#3D6B35',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
