/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6FFFE',
          100: '#CCFFFD',
          200: '#99FFFB',
          300: '#66FFF9',
          400: '#33FFF7',
          500: '#00F5FF', // Neon light blue
          600: '#00C4CC',
          700: '#009399',
          800: '#006266',
          900: '#003133',
        },
        dark: {
          50: '#1A1A1A',
          100: '#151515',
          200: '#101010',
          300: '#0D0D0D',
          400: '#0A0A0A', // Deep black
          500: '#070707',
          600: '#040404',
          700: '#020202',
          800: '#010101',
          900: '#000000',
        },
        neon: {
          blue: '#00F5FF',
          purple: '#9D4EDD',
          green: '#39FF14',
          orange: '#FF6B35',
          pink: '#FF10F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'slideIn': 'slideIn 0.5s ease-out',
        'fadeIn': 'fadeIn 0.3s ease-in',
      },
      keyframes: {
        glow: {
          from: { boxShadow: '0 0 5px #00F5FF, 0 0 10px #00F5FF, 0 0 15px #00F5FF' },
          to: { boxShadow: '0 0 10px #00F5FF, 0 0 20px #00F5FF, 0 0 30px #00F5FF' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        slideIn: {
          from: { transform: 'translateX(-100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' }
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};