/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base': 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        'on-surface': 'var(--text-primary)',
        'bg-soft': 'var(--bg-soft)',
        'on-bg-soft': 'var(--text-primary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-helper': 'var(--text-helper)',
        'accent-tangerine': 'var(--accent-tangerine)',
        'on-accent-tangerine': 'var(--on-accent-tangerine)',
        'accent-tangerine-hover': 'var(--accent-tangerine-hover)',
        'accent-stroke': 'var(--accent-stroke)',
        'accent-cream': 'var(--accent-cream)',
        'on-accent-cream': 'var(--on-accent-cream)',
        'accent-sage': 'var(--accent-sage)',
        'on-accent-sage': 'var(--on-accent-sage)',
        'accent-sky': 'var(--accent-sky)',
        'on-accent-sky': 'var(--on-accent-sky)',
        'accent-sky-stroke': 'var(--accent-sky-stroke)',
        'accent-lavender': 'var(--accent-lavender)',
        'on-accent-lavender': 'var(--on-accent-lavender)',
        'accent-lavender-stroke': 'var(--accent-lavender-stroke)',
        'accent-rose': 'var(--accent-rose)',
        'on-accent-rose': 'var(--on-accent-rose)',
        'accent-rose-stroke': 'var(--accent-rose-stroke)',
        'accent-mint': 'var(--accent-mint)',
        'on-accent-mint': 'var(--on-accent-mint)',
        'accent-mint-stroke': 'var(--accent-mint-stroke)',
        'badge-dark': 'var(--badge-dark)',
        'on-badge-dark': 'var(--on-badge-dark)',
        'border-subtle': 'var(--border-subtle)',
        'status-success-bg': 'var(--status-success-bg)',
        'status-success-text': 'var(--status-success-text)',
        'status-danger-bg': 'var(--status-danger-bg)',
        'status-danger-text': 'var(--status-danger-text)'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        eyebrow: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
};
