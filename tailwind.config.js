/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    // Complete colour replacement — no Tailwind defaults bleed through
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // Surface system — hue 265 (blue-charcoal), OKLCH tinted
      base:    '#0b0c13',
      raised:  '#111219',
      overlay: '#17181f',
      subtle:  '#1d1e27',
      // Border
      border: {
        DEFAULT: '#252636',
        strong:  '#353648',
      },
      // Text
      muted:     '#50516a',
      secondary: '#8789ab',
      primary:   '#ecedf4',
      // Pure anchors
      white: '#f8f9fd',
      black: '#07080d',
      // Project swatch base colours
      project: {
        meridian: '#0a1628',
        verso:    '#16091a',
        slate:    '#0b1810',
      },
    },
    fontFamily: {
      sans: ['"Inter"', '"Inter var"', 'system-ui', '-apple-system', 'sans-serif'],
    },
    fontSize: {
      xs:   ['0.75rem',   { lineHeight: '1.4',  letterSpacing: '0.04em' }],
      sm:   ['0.875rem',  { lineHeight: '1.5',  letterSpacing: '0.01em' }],
      base: ['1rem',      { lineHeight: '1.65', letterSpacing: '-0.005em' }],
      lg:   ['1.125rem',  { lineHeight: '1.65', letterSpacing: '-0.01em' }],
      xl:   ['1.25rem',   { lineHeight: '1.5',  letterSpacing: '-0.015em' }],
      '2xl':['1.5rem',    { lineHeight: '1.35', letterSpacing: '-0.02em' }],
      '3xl':['1.875rem',  { lineHeight: '1.25', letterSpacing: '-0.025em' }],
      '4xl':['2.25rem',   { lineHeight: '1.15', letterSpacing: '-0.03em' }],
      '5xl':['3rem',      { lineHeight: '1.05', letterSpacing: '-0.035em' }],
      '6xl':['3.75rem',   { lineHeight: '0.97', letterSpacing: '-0.04em' }],
      '7xl':['4.5rem',    { lineHeight: '0.95', letterSpacing: '-0.042em' }],
      '8xl':['6rem',      { lineHeight: '0.92', letterSpacing: '-0.045em' }],
      '9xl':['8rem',      { lineHeight: '0.90', letterSpacing: '-0.05em' }],
    },
    screens: {
      sm:  '640px',
      md:  '768px',
      lg:  '1024px',
      xl:  '1280px',
      '2xl': '1536px',
    },
    extend: {
      backgroundImage: {
        separator: 'linear-gradient(to right, #252636 88%, transparent)',
      },
      maxWidth: {
        site:  '1200px',
        prose: '65ch',
      },
      transitionTimingFunction: {
        'out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'out-expo':  'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
