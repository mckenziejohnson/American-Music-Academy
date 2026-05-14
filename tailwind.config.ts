import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Heritage palette — deep midnight, antique brass, ivory
        ink: {
          DEFAULT: '#0E1A2B',  // deep midnight blue — primary
          50: '#F4F6FA',
          100: '#E5EAF1',
          200: '#C1CCDC',
          400: '#5C7290',
          700: '#1F3050',
          900: '#0E1A2B',
        },
        brass: {
          DEFAULT: '#B8965A',   // antique brass — accent
          50: '#FBF6EB',
          100: '#F1E5C8',
          200: '#E2CC93',
          400: '#C9A961',
          500: '#B8965A',
          700: '#8A6F3F',
          900: '#5A4928',
        },
        ivory: {
          DEFAULT: '#F8F4EC',   // warm cream background
          50: '#FDFBF6',
          100: '#F8F4EC',
          200: '#EEE7D5',
        },
        wine: {
          DEFAULT: '#6E2A2A',   // burgundy accent — theater curtain
          400: '#8B3A3A',
          700: '#4F1E1E',
        },
      },
      fontFamily: {
        // Fraunces = heritage display serif (loaded via next/font in layout)
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        // Trebuchet MS = brand UI font (system, no load)
        ui: ['"Trebuchet MS"', 'Lucida Grande', 'Helvetica', 'sans-serif'],
        // Roboto = brand body (Google Font, loaded in layout)
        body: ['var(--font-roboto)', 'Roboto', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Editorial type scale
        'display-xl': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5.5vw, 4.75rem)', { lineHeight: '1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.625rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.005em' }],
      },
      maxWidth: {
        prose: '68ch',
        container: '1280px',
        wide: '1440px',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slow-pan': 'slowPan 30s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowPan: {
          '0%': { transform: 'scale(1.05) translateX(0)' },
          '100%': { transform: 'scale(1.1) translateX(-2%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
