import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{html,ts,scss}', './index.tsx'],
  theme: {
    extend: {
      colors: {
        // Brand: the same in both themes
        vinho: '#7A0C2E',
        noite: '#1E040C',
        profundo: '#2A0A14',
        ceu: '#9DD8F1',
        aco: '#256A8C',
        sol: '#F2C230',
        rosa: '#F0A3B8',
        // Roles: values per theme live in styles.scss
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        action: 'var(--action)',
        'on-action': 'var(--on-action)'
      },
      fontFamily: {
        display: ['"Familjen Grotesk Variable"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: { check: '4px', control: '8px', card: '16px' }
    }
  },
  plugins: []
};

export default config;
