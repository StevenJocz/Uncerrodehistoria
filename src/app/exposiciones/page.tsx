import { InsidePage } from '@/components/inside-page';
import { ExhibitionGallery } from '@/components/exhibition-gallery';
import { pageMetadata } from '@/lib/site';
import { getExhibition } from '@/lib/territorio';
import { getCopy } from '@/lib/site-copy';

export const metadata = pageMetadata('Bello a través del tiempo', 'Explora la exposición fotográfica de Bello: nueve comparaciones del antes y después de su territorio.', '/exposiciones');
export const dynamic = 'force-dynamic';
export default async function ExhibitionPage() { const [exhibition, c] = await Promise.all([getExhibition(), getCopy('exposiciones')]); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-content"><ExhibitionGallery exhibition={exhibition} credit={c.credito}/></section></InsidePage>; }
