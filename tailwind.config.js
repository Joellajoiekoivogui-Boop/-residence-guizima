/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glow: '#1fe3ff',
        brand: {
          50: '#eef4ff',
          100: '#dbe7ff',
          200: '#bcd2ff',
          300: '#7fa6ec',
          400: '#3b96ff',
          500: '#1277f5',
          600: '#0a5ae0',
          700: '#0a36c9',
          800: '#0b2fb0',
          900: '#050f4d',
        },
        forest: {
          50: '#f0f7ec',
          100: '#dcefd3',
          200: '#b9dfaa',
          300: '#8ec97a',
          400: '#68b152',
          500: '#4a9635',
          600: '#377828',
          700: '#2d5016',
          800: '#284a1d',
          900: '#233f1b',
        },
        dark: {
          50: '#f3f7ff',
          100: '#e4ecfb',
          200: '#c5d3f2',
          300: '#a3b5e0',
          400: '#7385b8',
          500: '#566394',
          600: '#3f4c80',
          700: '#26366f',
          800: '#12246b',
          900: '#08185a',
          950: '#050f4d',
        },
        sun: {
          300: '#ffe552',
          400: '#ffd90a',
          500: '#f5c400',
        }
      },
      fontFamily: {
        display: ['Kanit', 'system-ui', 'sans-serif'],
        body: ['Kanit', 'system-ui', 'sans-serif'],
      },
      /* Échelle typographique fluide : chaque taille interpole entre
         un rendu mobile (~375px) et un rendu desktop (~1280px) via clamp().
         Toutes les classes text-* existantes deviennent responsive
         automatiquement, sans toucher aux composants. */
      fontSize: {
        xs:   ['clamp(0.72rem, 0.71rem + 0.05vw, 0.75rem)',   { lineHeight: '1.6' }],
        sm:   ['clamp(0.82rem, 0.80rem + 0.10vw, 0.875rem)',  { lineHeight: '1.6' }],
        base: ['clamp(0.95rem, 0.93rem + 0.09vw, 1rem)',      { lineHeight: '1.65' }],
        lg:   ['clamp(1.05rem, 1.02rem + 0.13vw, 1.125rem)',  { lineHeight: '1.6' }],
        xl:   ['clamp(1.13rem, 1.08rem + 0.21vw, 1.25rem)',   { lineHeight: '1.55' }],
        '2xl':['clamp(1.30rem, 1.22rem + 0.35vw, 1.5rem)',    { lineHeight: '1.4' }],
        '3xl':['clamp(1.55rem, 1.42rem + 0.57vw, 1.875rem)',  { lineHeight: '1.25' }],
        '4xl':['clamp(1.80rem, 1.61rem + 0.80vw, 2.25rem)',   { lineHeight: '1.2' }],
        '5xl':['clamp(2.20rem, 1.87rem + 1.41vw, 3rem)',      { lineHeight: '1.12' }],
        '6xl':['clamp(2.60rem, 2.12rem + 2.03vw, 3.75rem)',   { lineHeight: '1.08' }],
        '7xl':['clamp(3.00rem, 2.38rem + 2.65vw, 4.5rem)',    { lineHeight: '1.05' }],
        '8xl':['clamp(3.60rem, 2.60rem + 4.24vw, 6rem)',      { lineHeight: '1.03' }],
        '9xl':['clamp(4.50rem, 3.05rem + 6.19vw, 8rem)',      { lineHeight: '1' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
