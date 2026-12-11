/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          navy: '#0F2942',
          slate: '#1E293B',
          steel: '#2B6CB0',
          mist: '#F8FAFC',
          border: '#E2E8F0',
          muted: '#64748B',
        },
      },
    },
  },
  plugins: [],
};
