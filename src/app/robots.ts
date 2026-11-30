import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots { return process.env.SITE_NOINDEX === 'true' ? { rules: { userAgent: '*', allow: '/' } } : { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` }; }
