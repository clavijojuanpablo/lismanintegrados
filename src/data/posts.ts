import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Newest first. Ties cannot happen: every post has its own timestamp. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

// Dates are stored as the site's wall-clock time ("2026-10-30T04:46:03"), so they are read as UTC
// and formatted as UTC: the visitor's or the build machine's time zone never shifts the day.
const asDate = (iso: string) => new Date(`${iso}Z`);
const part = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-ES', { timeZone: 'UTC', ...opts }).format(asDate(iso));

/** "octubre 30, 2026" */
export const shortDate = (iso: string) =>
  `${part(iso, { month: 'long' })} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;

/** "30 de octubre de 2026" */
export const longDate = (iso: string) =>
  `${Number(iso.slice(8, 10))} de ${part(iso, { month: 'long' })} de ${iso.slice(0, 4)}`;

/** "4:46 am" */
export function time(iso: string) {
  const h = Number(iso.slice(11, 13));
  return `${h % 12 || 12}:${iso.slice(14, 16)} ${h < 12 ? 'am' : 'pm'}`;
}

/** "/2026/10/30/" */
export const datePath = (iso: string) => `/${iso.slice(0, 10).replaceAll('-', '/')}/`;

export const plainText = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
