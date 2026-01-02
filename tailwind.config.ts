import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f8ff',
          100: '#cee8ff',
          200: '#9dd1ff',
          300: '#6db9ff',
          400: '#3ca2ff',
          500: '#0c8aff',
          600: '#006dd6',
          700: '#0050a0',
          800: '#00336a',
          900: '#001634'
        },
        accent: {
          500: '#ff8a44'
        },
        neutral: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5f5',
          200: '#e2e8f0',
          100: '#f1f5f9'
        }
      }
    }
  },
  plugins: []
};

export default config;
