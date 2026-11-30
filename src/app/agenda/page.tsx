import { InsidePage } from '@/components/inside-page';
import { pageMetadata } from '@/lib/site';
import { getCopy } from '@/lib/site-copy';
export const metadata = pageMetadata('Agenda cultural', 'Encuentra novedades y actividades culturales de Un Cerro de Historias en Bello, Antioquia.', '/agenda');
export const dynamic = 'force-dynamic';
export default async function AgendaPage() { const c = await getCopy('agenda'); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-content"><div className="inside-callout"><h2>{c.bloqueTitulo}</h2><p>{c.bloqueTexto}</p><a className="button" href="https://www.instagram.com/uncerrodehistorias/" target="_blank" rel="noreferrer">Ver novedades en Instagram →</a></div></section></InsidePage>; }
