import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, type Locale } from '../consts';
import { localizePath } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;
export type GalleryItem = CollectionEntry<'gallery'>;

const localePrefix = new RegExp(`^(${LOCALES.join('|')})/`);

export function entrySlug(id: string): string {
  return id.replace(localePrefix, '');
}

export function postSlug(entry: Post): string {
  return entrySlug(entry.id);
}

export function gallerySlug(entry: GalleryItem): string {
  return entrySlug(entry.id);
}

export async function getPosts(lang: Locale): Promise<Post[]> {
  const posts = (await getCollection('blog')).filter((p) => p.data.lang === lang);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostAlternatePaths(entry: Post): Promise<Partial<Record<Locale, string>>> {
  const translations = (await getCollection('blog')).filter(
    (post) => post.data.translationKey === entry.data.translationKey
  );

  return Object.fromEntries(
    translations.map((post) => [
      post.data.lang,
      localizePath(`/blog/${postSlug(post)}`, post.data.lang),
    ])
  );
}

export async function getGallery(lang: Locale): Promise<GalleryItem[]> {
  const items = (await getCollection('gallery')).filter((g) => g.data.lang === lang);
  return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

const DATE_LOCALE: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  es: 'es-ES',
  de: 'de-DE',
  fr: 'fr-FR',
};

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
