import Link from 'next/link';
import { InsidePage } from '@/components/inside-page';
import { pageMetadata } from '@/lib/site';
import { getCopy } from '@/lib/site-copy';
export const metadata = pageMetadata('Comunidad', 'Comparte historias y proyectos de la comunidad de Bello con Un Cerro de Historias.', '/comunidad');
export const dynamic = 'force-dynamic';
export default async function CommunityPage() { const c = await getCopy('comunidad'); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-split"><div className="inside-image community-image" role="img" aria-label="Ilustración de una comunidad pintando un mural"/><div><p className="eyebrow">{c.bloqueEtiqueta}</p><h2>{c.bloqueTitulo}</h2><p>{c.bloqueTexto}</p><Link className="button" href="/contacto">Cuéntanos tu historia →</Link></div></section></InsidePage>; }
