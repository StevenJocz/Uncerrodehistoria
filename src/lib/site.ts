import type { Metadata } from 'next';

export const siteUrl = process.env.SITE_URL || 'https://uncerrodehistorias.com';
export const siteName = 'Un Cerro de Historias';
export const siteDescription = 'Medio de comunicación independiente de Bello, Antioquia: historias, cultura, memoria, fotografía y podcast del territorio.';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return { title: fullTitle, description, alternates: { canonical: path }, openGraph: { type: 'website', title: fullTitle, description, url: path, siteName, locale: 'es_CO', images: [{ url: '/images/hero-animado.png', alt: 'Ilustración del cerro Quitasol y Bello' }] }, twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/images/hero-animado.png'] } };
}
