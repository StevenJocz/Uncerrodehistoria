import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { siteDescription, siteName, siteUrl } from '@/lib/site';
import './globals.css';
import './interiores.css';
import './footer.css';

export const metadata: Metadata = { metadataBase: new URL(siteUrl), robots: process.env.SITE_NOINDEX === 'true' ? { index: false, follow: false } : undefined, title: `${siteName} | Historias y cultura de Bello`, description: siteDescription, openGraph: { type: 'website', title: `${siteName} | Historias y cultura de Bello`, description: siteDescription, siteName, locale: 'es_CO', images: [{ url: '/images/hero-animado.png', alt: 'Ilustración del cerro Quitasol y Bello' }] }, twitter: { card: 'summary_large_image', title: `${siteName} | Historias y cultura de Bello`, description: siteDescription, images: ['/images/hero-animado.png'] } };
const organization = { '@context': 'https://schema.org', '@type': 'NewsMediaOrganization', name: siteName, url: siteUrl, description: siteDescription, logo: `${siteUrl}/images/logo-original.png`, sameAs: ['https://www.instagram.com/uncerrodehistorias/', 'https://www.youtube.com/@uncerrodehistorias', 'https://www.facebook.com/bellociudadartista', 'https://www.tiktok.com/@uncerrodehistorias'] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CO"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }}/>{children}<Footer/></body></html>;
}
