export const SUPPORTED_LANGS = ['en', 'de', 'zh'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function getIntlLocale(lang: Lang): string {
  if (lang === 'de') return 'de-DE';
  if (lang === 'zh') return 'zh-CN';
  return 'en-GB';
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(getIntlLocale(lang), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
