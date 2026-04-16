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
          DEFAULT: '#185FA5',
          dark: '#0C447C',
          light: '#E6F1FB',
        },
        text: {
          primary: '#2C2C2A',
          secondary: '#5F5E5A',
          tertiary: '#888780',
        },
        success: '#639922',
        warning: '#EF9F27',
        danger: '#E24B4A',
        bg: {
          primary: '#FFFFFF',
          secondary: '#F8F8F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '8px',
        panel: '12px',
      },
    },
  },
  plugins: [],
}
