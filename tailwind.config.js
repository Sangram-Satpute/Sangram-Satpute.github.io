/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'] },
      colors: {
        night: { 950: '#04060f', 900: '#070b1a', 800: '#0c1226', 700: '#131b36' },
        aurora: { blue: '#4f8cff', violet: '#8b5cf6', cyan: '#22d3ee' },
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-14px,0)' } },
        drift: { '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' }, '50%': { transform: 'translate3d(40px,-30px,0) scale(1.1)' } },
        blink: { '50%': { opacity: '0' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
}
