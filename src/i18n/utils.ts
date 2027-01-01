import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

export function localizedPaths(path: string) {
  const clean = path.replace(/^\/id(?=\/|$)/, '') || '/';
  const slug = clean.replace(/\/$/, '');
  if (slug === '/blog/tahun-baru-di-bali' || slug === '/blog/new-years-eve-in-bali') {
    return { en: '/blog/new-years-eve-in-bali/', id: '/id/blog/tahun-baru-di-bali/' };
  }
  return { en: clean, id: '/id' + clean };
}
