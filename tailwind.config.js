/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(['canvas', 'panel', 'surface', 'ink', 'muted', 'line', 'accent'].map(name => [name, `rgb(var(--${name}) / <alpha-value>)`])),
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], mono: ['ui-monospace', 'SFMono-Regular', 'monospace'] },
      boxShadow: { soft: '0 20px 65px -24px rgb(0 42 42 / 0.2)' },
    },
  },
  plugins: [],
};
