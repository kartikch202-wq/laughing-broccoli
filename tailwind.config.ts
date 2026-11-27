import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08090D',
        surface: '#10121A',
        elevated: '#161924',
        accent: {
          purple: '#8B5CF6',
          cyan: '#00D9FF',
          neon: '#B6FF5C',
        },
        ink: {
          primary: '#F5F5F7',
          muted: '#A1A1AA',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px -6px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 24px -6px rgba(0, 217, 255, 0.3)',
        card: '0 12px 36px -14px rgba(0, 0, 0, 0.65)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
