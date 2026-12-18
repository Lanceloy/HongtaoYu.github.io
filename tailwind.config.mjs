import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette #2 (Retro Editorial): Forest Green + Walkman Amber + Matte Black + Warm Archival Paper
        paper: '#F4EFE6',
        surface: '#FAF6EE',
        card: '#FFFFFF',
        forest: '#36533E',
        forestDeep: '#273D2D',
        forestLine: '#4A6B53',
        amber: '#D87F24',
        amberBright: '#E9973E',
        amberDeep: '#B56617',
        obsidian: '#1A1A1A',
        obsidianSurface: '#242424',
        obsidianLine: '#363636',
        ink: '#1A1A1A',
        muted: '#4F534E',
        subtle: '#6A6E68',
        hairline: '#D8D1C4',
        // Semantic aliases so subpages stay consistent without breaking tokens
        slateaccent: '#36533E',
        terracotta: '#D87F24',
        terracottaLight: '#E9973E',
        moss: '#36533E',
      },
      fontFamily: {
        display: ['"Fraunces"', '"Noto Sans SC"', 'Georgia', 'serif'],
        serif: ['"Fraunces"', '"Noto Sans SC"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans SC"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [typography],
};
