/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base': '#FFFFFF',
        surface: '#FFFFFF',
        'on-surface': '#18181B',
        'bg-soft': '#F4F4F5',
        'on-bg-soft': '#18181B',
        'text-primary': '#18181B',
        'text-secondary': '#52525B',
        'text-helper': '#71717A',
        'accent-tangerine': '#FF9E2C',
        'on-accent-tangerine': '#18181B',
        'accent-tangerine-hover': '#F58B14',
        'accent-stroke': '#E67E17',
        'accent-cream': '#FDE6C4',
        'on-accent-cream': '#18181B',
        'accent-sage': '#C7E8B5',
        'on-accent-sage': '#18181B',
        'badge-dark': '#1E1E1E',
        'on-badge-dark': '#FFFFFF',
        'border-subtle': '#E4E4E7',
        'status-success-bg': '#DCFCE7',
        'status-success-text': '#166534',
        'status-danger-bg': '#FEE2E2',
        'status-danger-text': '#991B1B'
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
