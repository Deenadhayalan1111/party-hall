import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#FDF8ED',
          100: '#F9EDCE',
          200: '#F2D89A',
          300: '#E8BE5E',
          400: '#C9A84C',
          500: '#A07730',
          600: '#7D5A20',
          700: '#5A3F14',
          800: '#3A270A',
          900: '#1C1204',
        },
        champagne: {
          50:  '#FDFAF4',
          100: '#F9F0E0',
          200: '#F5E6C8',
          300: '#EDD09A',
          400: '#E2B56A',
          500: '#D49A3F',
          600: '#A87928',
          700: '#7D5818',
          800: '#52390D',
          900: '#281C05',
        },
        ivory: '#FFFFFF',
        richblack: '#071426',
        charcoal: '#0B1F3A',
        glass: 'rgba(255,255,255,0.05)',
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#60A5FA',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #F5E6C8 50%, #A07730 100%)',
        'dark-gradient': 'linear-gradient(135deg, #071426 0%, #0B1F3A 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'hero-gradient': 'linear-gradient(to bottom, rgba(7,20,38,0.3) 0%, rgba(7,20,38,0.7) 60%, rgba(7,20,38,0.95) 100%)',
      },
      boxShadow: {
        'gold-sm':  '0 2px 8px rgba(201,168,76,0.25)',
        'gold-md':  '0 4px 20px rgba(201,168,76,0.35)',
        'gold-lg':  '0 8px 40px rgba(201,168,76,0.45)',
        'gold-xl':  '0 16px 60px rgba(201,168,76,0.5)',
        'luxury':   '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.1)',
        'glass':    '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
        'card':     '0 4px 24px rgba(0,0,0,0.15)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.25)',
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease-out',
        'fade-in':     'fadeIn 0.5s ease-out',
        'shimmer':     'shimmer 2s linear infinite',
        'float':       'float 4s ease-in-out infinite',
        'pulse-gold':  'pulseGold 2s ease-in-out infinite',
        'spin-slow':   'spin 8s linear infinite',
        'marquee':     'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0)' },
          '50%':      { boxShadow: '0 0 0 10px rgba(201,168,76,0.15)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
} satisfies Config
