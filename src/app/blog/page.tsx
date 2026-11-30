import Link from 'next/link';
import { Header } from '@/components/header';
import { formatDate, postHref, getPosts } from '@/lib/posts';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Blog', 'Historias, crónicas y noticias sobre la cultura, la comunidad y la memoria de Bello, Antioquia.', '/blog');

export const dynamic = 'force-dynamic';
export default async function BlogPage() {
  const posts = await getPosts();
  return <><Header/><main className="blog-page"><div className="blog-intro"><p className="eyebrow">Voces del territorio</p><h1>Historias que<br/>nos encuentran.</h1><p>Lee sobre la gente, la cultura y la memoria de Bello.</p><Link className="blog-back" href="/">Volver al inicio</Link></div><section className="blog-list" aria-label="Todas las publicaciones"><div className="blog-list-heading"><h2>Todas las historias</h2><span>{posts.length} publicaciones</span></div><div className="blog-grid">{posts.map(post => <article className="blog-card" key={post.slug}><Link href={postHref(post.slug)} className="blog-card-link">{post.image && <div className="blog-card-image" style={{ backgroundImage: `url('${post.image}')` }}/>}<div className="blog-card-copy"><p className="blog-meta"><time dateTime={post.date}>{formatDate(post.date)}</time>{post.categories.length > 0 && <> · {post.categories.join(', ')}</>}</p><h3>{post.title}</h3><p>{post.excerpt}</p><strong>Leer historia →</strong></div></Link></article>)}</div></section></main></>;
}

