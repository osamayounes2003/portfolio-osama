/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        secondary: '#FF6B6B',
        'bg-light': '#FAFAFA',
        'bg-dark': '#0A0A0A',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      backdropBlur: {
        glass: '12px',
      },
      animation: {
        'badge-pulse': 'badgePulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        badgePulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(108, 99, 255, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(108, 99, 255, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
