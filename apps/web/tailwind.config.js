const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    path.join(__dirname, './src/**/*.{js,ts,jsx,tsx,mdx}'),
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          secondary: 'var(--brand-secondary)',
          accent: 'var(--brand-accent)',
        },
        fbc: {
          violet:        '#5B5BD6',
          'violet-light':'#EEF2FF',
          'violet-mid':  '#A5B4FC',
          dark:          '#111827',
          gray:          '#6B7280',
          light:         '#F9FAFB',
        },
        equios: {
          midnight:   '#242B40',
          dusk:       '#6380A6',
          terracotta: '#A6654E',
          charcoal:   '#3B3C40',
          cloud:      '#F2F2F2',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'equios-hero':        'linear-gradient(135deg, #242B40 0%, #3D5478 55%, #6380A6 100%)',
        'equios-hero-mobile': 'linear-gradient(180deg, #242B40 0%, #3D5478 55%, #6380A6 100%)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
