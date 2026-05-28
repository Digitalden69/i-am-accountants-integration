import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E1612',
          900: '#0A0F0C',
          800: '#14201A',
          700: '#1E2D25',
          600: '#3D4F46'
        },
        muted: '#8A958F',
        cream: {
          DEFAULT: '#F9F4EA',
          50: '#FDFAF2',
          200: '#EFE6D1'
        },
        forest: {
          DEFAULT: '#1F4030',
          400: '#2E5A43',
          200: '#3F6351',
          900: '#13281E'
        },
        gold: {
          DEFAULT: '#C9A24B',
          300: '#E0C886',
          200: '#DBBE74'
        },
        mint: '#7FE3B0',
        electric: {
          DEFAULT: '#34E0A1',
          400: '#5BE9B5',
          600: '#1FB97F'
        },
        danger: '#B23A48'
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace']
      },
      maxWidth: {
        container: '1200px'
      },
      keyframes: {
        'drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(4%, -6%) scale(1.12)' },
          '66%': { transform: 'translate(-5%, 4%) scale(0.94)' }
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' }
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' }
        }
      },
      animation: {
        'drift-slow': 'drift 24s ease-in-out infinite',
        'drift-slower': 'drift 34s ease-in-out infinite',
        'shimmer': 'shimmer 6s linear infinite',
        'marquee': 'marquee 32s linear infinite',
        'float': 'float 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
export default config;
