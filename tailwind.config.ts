import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0B',
        surface: '#141414',
        surface2: '#1B1A18',
        gold: {
          DEFAULT: '#C8A46B',
          light: '#DDBE8C',
          dim: '#8A7350',
        },
        ivory: '#ECECEC',
        haze: 'rgba(236,236,236,0.06)',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 9vw, 8.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.75rem, 3.4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        label: ['0.75rem', { lineHeight: '1', letterSpacing: '0.28em' }],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config;
