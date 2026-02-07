/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0d47a1', light: '#5472d3', dark: '#002171' },
        civic: { green: '#2e7d32', blue: '#1565c0', orange: '#ef6c00' },
      },
      fontFamily: { sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'] },
      minHeight: { kiosk: 'min(100dvh, 720px)' },
    },
  },
  plugins: [],
}
