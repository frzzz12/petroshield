import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.join(__dirname, 'index.html').replace(/\\/g, '/'),
    path.join(__dirname, 'src/**/*.{js,ts,jsx,tsx}').replace(/\\/g, '/'),
  ],
  theme: {
    extend: {
      colors: {
        copper: {
          DEFAULT: '#B85014',
          dark: '#8F3B0B',
          light: '#E07A28',
          hover: '#A1440E',
          subtle: 'rgba(184, 80, 20, 0.08)',
        },
        crimson: {
          DEFAULT: '#8C1D18',
          dark: '#5E110E',
          light: '#B42822',
        },
        brand: {
          black: '#161618',
          slate: '#232428',
          gray: {
            100: '#E8E6E1',
            200: '#D4D0C8',
            400: '#8E8E93',
            600: '#5A5A60',
            800: '#2C2C2E',
          },
          warm: '#FAF9F7',
          off: '#F2EFE9',
        }
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        hero: ['"Geist Variable"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        heading: ['"Geist Variable"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        body: ['"Geist Variable"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(22, 22, 24, 0.04)',
        'card': '0 8px 30px rgba(22, 22, 24, 0.08)',
        'lifted': '0 20px 60px rgba(22, 22, 24, 0.12)',
      },
      borderRadius: {
        'brand': '8px',
        'brand-lg': '16px',
      }
    },
  },
  plugins: [],
}
