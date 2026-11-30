import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { formatDate, postHref, getPosts, type PostBlock, type PostEntity } from '@/lib/posts';
import { siteName, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamic = 'force-dynamic';
async function findPost(slug: string) { return (await getPosts()).find(item => item.slug === slug || encodeURIComponent(item.slug).toLowerCase() === slug.toLowerCase()); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const post = await findPost(slug); if (!post) return {}; const title = `${post.title} | ${siteName}`; const url = postHref(post.slug); const images = post.image ? [{ url: post.image, alt: `Imagen de ${post.title}` }] : []; return { title, description: post.excerpt, alternates: { canonical: url }, openGraph: { type: 'article', title, description: post.excerpt, url, siteName, locale: 'es_CO', publishedTime: post.date, images }, twitter: { card: 'summary_large_image', title, description: post.excerpt, images: post.image ? [post.image] : [] } }; }

function ContentBlock({ block, entities }: { block: PostBlock; entities: Record<string, PostEntity> }) {
  if (block.type === 'atomic') {
    const entity = entities[String(block.entityRanges?.[0]?.key)];
    if (entity?.type === 'IMAGE' && entity.data.localSrc) return <figure className="article-image"><img src={entity.data.localSrc} alt="" loading="lazy"/></figure>;
    if (entity?.type === 'DIVIDER') return <hr/>;
    return null;
  }
  if (!block.text.trim()) return null;
  const boundaries = new Set([0, block.text.length]);
  for (const range of [...block.inlineStyleRanges, ...block.entityRanges]) { boundaries.add(range.offset); boundaries.add(range.offset + range.length); }
  const cuts = [...boundaries].sort((a, b) => a - b);
  const children = cuts.slice(0, -1).map((start, index) => {
    const end = cuts[index + 1];
    let node: ReactNode = block.text.slice(start, end);
    const active = block.inlineStyleRanges.filter(range => range.offset <= start && range.offset + range.length >= end).map(range => range.style);
    if (active.includes('BOLD')) node = <strong>{node}</strong>;
    if (active.includes('ITALIC')) node = <em>{node}</em>;
    if (active.includes('UNDERLINE')) node = <u>{node}</u>;
    const linkRange = block.entityRanges.find(range => range.offset <= start && range.offset + range.length >= end);
    const entity = linkRange ? entities[String(linkRange.key)] : undefined;
    const href = entity?.type === 'LINK' ? entity.data.url || entity.data.href : undefined;
    if (href && /^(https?:|mailto:|tel:)/i.test(href)) node = <a href={href}>{node}</a>;
    return <span key={start}>{node}</span>;
  });
  const Tag = block.type === 'header-one' ? 'h2' : block.type === 'header-two' || block.type === 'header-three' ? 'h3' : block.type === 'blockquote' ? 'blockquote' : 'p';
  return <Tag>{children}</Tag>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) notFound();
  const recent = (await getPosts()).filter(item => item.slug !== post.slug).slice(0, 3);
  const structuredData = { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.excerpt, datePublished: post.date, mainEntityOfPage: `${siteUrl}${postHref(post.slug)}`, ...(post.image ? { image: [`${siteUrl}${post.image}`] } : {}), author: { '@type': 'Organization', name: siteName, url: siteUrl }, publisher: { '@type': 'Organization', name: siteName, logo: { '@type': 'ImageObject', url: `${siteUrl}/images/logo-original.png` } } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/><Header/><main className="article-page"><div className="article-top"><Link className="blog-back" href="/blog">← Todas las historias</Link><p className="blog-meta"><time dateTime={post.date}>{formatDate(post.date)}</time>{post.categories.length > 0 && <> · {post.categories.join(', ')}</>}</p><h1>{post.title}</h1></div>{post.image && <div className="article-cover"><img src={post.image} alt={`Imagen principal: ${post.title}`}/></div>}<article className="article-content">{post.blocks.map((block, index) => { const entity = post.entities[String(block.entityRanges?.[0]?.key)]; if (block.type === 'atomic' && entity?.data.localSrc === post.image && index === 0) return null; return <ContentBlock key={block.key || index} block={block} entities={post.entities}/>; })}</article><aside className="article-recent"><h2>Más historias del cerro</h2><div>{recent.map(item => <Link key={item.slug} href={postHref(item.slug)}><span>{formatDate(item.date)}</span><strong>{item.title}</strong><span>Leer historia →</span></Link>)}</div></aside></main></>;
}

