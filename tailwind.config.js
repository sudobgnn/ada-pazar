/** Brand colors live in CSS variables (src/index.css) so the whole palette can be changed in one place. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--c-ink)',
        sand: 'var(--c-sand)',
        body: 'var(--c-text)',
        muted: 'var(--c-muted)',
        line: 'var(--c-line)',
        accent: 'var(--c-accent)',
        'accent-dark': 'var(--c-accent-dark)',
        'accent-soft': 'var(--c-accent-soft)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      borderRadius: { DEFAULT: '6px' },
    },
  },
  plugins: [],
};
