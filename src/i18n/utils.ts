import { DEFAULT_LOCALE, NON_DEFAULT_LOCALES, type Locale } from '../consts';
import { ui, type UIKey } from './ui';

export function getLangFromUrl(url: URL): Locale {
  const [, seg] = url.pathname.split('/');
  if ((NON_DEFAULT_LOCALES as readonly string[]).includes(seg)) return seg as Locale;
  return DEFAULT_LOCALE;
}

export function useTranslations(lang: Locale) {
  return function t(key: UIKey): string {
    return ui[lang]?.[key] ?? ui[DEFAULT_LOCALE][key] ?? key;
  };
}

// Remove a leading locale prefix, returning the path as seen by the default locale.
export function stripLocale(path: string): string {
  const [, seg, ...rest] = path.split('/');
  if ((NON_DEFAULT_LOCALES as readonly string[]).includes(seg)) {
    const remainder = '/' + rest.join('/');
    return remainder === '/' ? '/' : remainder.replace(/\/$/, '') || '/';
  }
  return path;
}

// Build a path prefixed with the locale (default locale has no prefix).
export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '/' : `${clean.replace(/\/+$/, '')}/`;
  if (lang === DEFAULT_LOCALE) return normalized;
  return normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
}

// Given the current path, return the equivalent URL in another locale.
export function alternatePath(currentPath: string, target: Locale): string {
  const base = stripLocale(currentPath);
  return localizePath(base || '/', target);
}
