import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F2EC',
        surface: '#FAF8F4',
        card: '#FFFFFF',
        ink: '#17181A',
        muted: '#52575E',
        subtle: '#6E737B',
        slateaccent: '#355063',
        clay: '#8F6A52',
        moss: '#3E5E4E',
        hairline: '#DDD7CD',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans SC"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
};
