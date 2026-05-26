import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        cyber: {
          50: '#eefbff',
          100: '#d8f7ff',
          300: '#64dcff',
          400: '#21c6ff',
          500: '#00a9ff',
          700: '#0872b5',
          950: '#03111f'
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(33, 198, 255, 0.35)',
        soft: '0 20px 70px rgba(15, 23, 42, 0.22)'
      },
      animation: {
        'slow-pulse': 'slowPulse 7s ease-in-out infinite',
        'grid-move': 'gridMove 22s linear infinite'
      },
      keyframes: {
        slowPulse: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' }
        },
        gridMove: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-60px, -60px, 0)' }
        }
      }
    }
  },
  plugins: [typography]
};

export default config;
