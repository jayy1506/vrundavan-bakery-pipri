/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8ED',
        'ivory-deep': '#F6EBDA',
        pistachio: '#A8B98A',
        'pistachio-soft': '#EDF2E4',
        forest: '#263D2B',
        'forest-soft': '#34513A',
        gold: '#C9A66B',
        'gold-soft': '#E6D3B0',
        chocolate: '#432B23',
        'chocolate-rich': '#2E1C16',
        burgundy: '#6E2634',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 32px -8px rgba(67, 43, 35, 0.08)',
        elevated: '0 24px 48px -12px rgba(38, 61, 43, 0.14)',
        gold: '0 10px 28px -6px rgba(201, 166, 107, 0.32)',
      },
    },
  },
  plugins: [],
};
