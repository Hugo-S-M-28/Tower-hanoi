/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(6, 182, 212, 0.6)',
        'glow-purple': '0 0 15px rgba(168, 85, 247, 0.6)',
        'glow-pink': '0 0 15px rgba(236, 72, 153, 0.6)',
        'glow-emerald': '0 0 15px rgba(16, 185, 129, 0.6)',
        'glow-amber': '0 0 15px rgba(245, 158, 11, 0.6)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
