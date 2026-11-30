import Link from 'next/link';
import { InsidePage } from '@/components/inside-page';
import { pageMetadata } from '@/lib/site';
import { getCopy } from '@/lib/site-copy';

export const metadata = pageMetadata('Acerca de UCH', 'Conoce la misión, el equipo y los valores de Un Cerro de Historias, medio independiente de Bello, Antioquia.', '/acerca-de-uch');
export const dynamic = 'force-dynamic';
export default async function AboutPage() { const c = await getCopy('acerca'); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-split"><div className="inside-image" role="img" aria-label="Ilustración del cerro Quitasol"/><div><p className="eyebrow">{c.misionEtiqueta}</p><h2>{c.misionTitulo}</h2><p>{c.misionTexto}</p></div></section><section className="inside-content inside-columns"><div><p className="eyebrow">{c.equipoEtiqueta}</p><h2>{c.equipoTitulo}</h2><p>{c.equipoTexto}</p></div><div><p className="eyebrow">{c.valoresEtiqueta}</p><h2>{c.valoresTitulo}</h2><p>{c.valoresTexto}</p><Link className="button" href="/contacto">Conversemos →</Link></div></section></InsidePage>; }
