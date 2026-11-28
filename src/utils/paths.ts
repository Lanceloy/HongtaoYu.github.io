/**
 * 自动拼接 Astro 配置的 base 路径，确保本地开发与 GitHub Pages 线上路径 100% 一致
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export const SUPPORTED_LANGS = ['en', 'de', 'zh'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
