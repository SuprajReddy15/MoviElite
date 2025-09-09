/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // unique signature palette (adjust as you like)
        'me-rose': '#ff5a7a',
        'me-indigo': '#6a5cff',
        'me-midnight': '#061025',
        'me-deep': '#0f172a',
      },
      backgroundImage: {
        'me-grad': 'linear-gradient(135deg,#6a5cff 0%, #ff5a7a 100%)',
        'me-dark-grad': 'linear-gradient(180deg, rgba(6,16,37,0.9), rgba(6,16,37,0.6))',
      },
      keyframes: {
        wiggleSlow: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        logoPulse: {
          '0%': { transform: 'scale(1)', opacity: 0.9 },
          '50%': { transform: 'scale(1.06)', opacity: 1 },
          '100%': { transform: 'scale(1)', opacity: 0.9 },
        },
      },
      animation: {
        wiggleSlow: 'wiggleSlow 4s ease-in-out infinite',
        logoPulse: 'logoPulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
