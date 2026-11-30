import type { MetadataRoute } from 'next';
import { getPosts, postHref } from '@/lib/posts';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const paths = ['', '/blog', '/agenda', '/comunidad', '/acerca-de-uch', '/exposiciones', '/ruta-de-cafe', '/servicios', '/contacto'];
  return [...paths.map(path => ({ url: `${siteUrl}${path}` })), ...posts.map(post => ({ url: `${siteUrl}${postHref(post.slug)}` }))];
}
