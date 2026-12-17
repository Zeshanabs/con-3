/** @type {import('tailwindcss').Config} */
// ============================================================
// BRAND COLOURS live here. Change a hex value once and the
// whole site updates. (Brand spec: do not change without approval.)
// ============================================================
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#082B36', dark: '#041A21', mid: '#0D3A48', line: '#164756' },
        bronze: { DEFAULT: '#AA784E', light: '#C99A6B', dark: '#8C6140' },
        ivory: { DEFAULT: '#F6F1E7', dim: '#D9D2C4' },
        status: { ongoing: '#AA784E', completed: '#3FA37A', bid: '#6F8F9A' },
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'Arial', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.03em', eyebrow: '0.22em' },
      maxWidth: { site: '1280px' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        swing: { '0%,100%': { transform: 'rotate(-4deg)' }, '50%': { transform: 'rotate(4deg)' } },
        pulsering: { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(1.6)', opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        swing: 'swing 4.5s ease-in-out infinite',
        pulsering: 'pulsering 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
