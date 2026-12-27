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
      /* Échelle typographique fluide : chaque taille grandit avec l'écran, de 320 px à 1280 px.
         Au-delà de 1440 px, c'est tout le site qui grandit (taille de `html` dans index.css).
         Jamais moins de 13 px, et 16 px pour le texte courant. */
      fontSize: {
        xs:   ['clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)',  { lineHeight: '1.5' }],
        sm:   ['clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)', { lineHeight: '1.55' }],
        base: ['clamp(1rem, 0.98rem + 0.11vw, 1.0625rem)',     { lineHeight: '1.6' }],
        lg:   ['clamp(1.0625rem, 1.02rem + 0.21vw, 1.1875rem)', { lineHeight: '1.55' }],
        xl:   ['clamp(1.125rem, 1.06rem + 0.32vw, 1.3125rem)', { lineHeight: '1.45' }],
        '2xl':['clamp(1.25rem, 1.15rem + 0.52vw, 1.5625rem)',  { lineHeight: '1.3' }],
        '3xl':['clamp(1.45rem, 1.28rem + 0.83vw, 1.95rem)',    { lineHeight: '1.2' }],
        '4xl':['clamp(1.65rem, 1.40rem + 1.25vw, 2.4rem)',     { lineHeight: '1.15' }],
        '5xl':['clamp(1.95rem, 1.57rem + 1.92vw, 3.1rem)',     { lineHeight: '1.1' }],
        '6xl':['clamp(2.25rem, 1.70rem + 2.75vw, 3.9rem)',     { lineHeight: '1.08' }],
        '7xl':['clamp(2.60rem, 1.93rem + 3.33vw, 4.6rem)',     { lineHeight: '1.05' }],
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
