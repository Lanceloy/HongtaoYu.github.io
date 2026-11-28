import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F4EF',
        surface: '#FFFFFF',
        ink: '#1C1E21',
        muted: '#5C6268',
        rational: '#5F7687',
        emotional: '#B89F8D',
        growth: '#6E8577',
        line: '#E4DFD7',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
};
