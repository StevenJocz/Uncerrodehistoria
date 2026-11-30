import rawPosts from '@/content/posts.json';
import { databaseConfigured, listContent } from './database';

export type PostBlock = { key: string; text: string; type: string; depth: number; inlineStyleRanges: { offset: number; length: number; style: string }[]; entityRanges: { offset: number; length: number; key: number }[] };
export type PostEntity = { type: string; data: { localSrc?: string | null; src?: string; url?: string; href?: string } };
export type Post = { slug: string; title: string; date: string; categories: string[]; excerpt: string; image: string | null; blocks: PostBlock[]; entities: Record<string, PostEntity>; originalUrl: string };
export async function getPosts(): Promise<Post[]> {
  if (!databaseConfigured()) {
    if (process.env.NODE_ENV === 'production') throw new Error('La base de datos no está configurada.');
    return rawPosts as Post[];
  }
  return (await listContent<Post>('posts')).sort((a, b) => b.date.localeCompare(a.date));
}
export const postHref = (slug: string) => `/blog/${encodeURIComponent(slug)}`;
export const formatDate = (date: string) => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' }).format(new Date(date));
