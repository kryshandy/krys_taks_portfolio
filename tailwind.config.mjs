/** @type {import('tailwindcss').Config} */
const rgb = v => `rgb(var(${v}) / <alpha-value>)`;

const config = {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,md,mdx,ts}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: rgb('--paper'), 2: rgb('--paper-2') },
        ink: { DEFAULT: rgb('--ink'), 2: rgb('--ink-2'), 3: rgb('--ink-3') },
        rule: rgb('--rule'),
        signal: { DEFAULT: rgb('--signal'), ink: rgb('--signal-ink') },
        ok: rgb('--ok'),
      },
      fontFamily: {
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        frame: 'var(--maxw)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
