import { InsidePage } from '@/components/inside-page';
import { pageMetadata } from '@/lib/site';
import { getCopy } from '@/lib/site-copy';

export const metadata = pageMetadata('Contacto', 'Comparte tu historia o proyecto con Un Cerro de Historias en Bello, Antioquia.', '/contacto');
export const dynamic = 'force-dynamic';
export default async function ContactPage() { const c = await getCopy('contacto'); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-content contact-layout"><div className="contact-card"><span className="contact-symbol" aria-hidden="true">✳</span><h2>{c.whatsappTitulo}</h2><p>{c.whatsappTexto}</p><a className="button" href={`https://wa.me/${c.whatsappNumero}`} target="_blank" rel="noreferrer">Abrir WhatsApp →</a></div><div className="contact-card contact-card-alt"><span className="contact-symbol" aria-hidden="true">✳</span><h2>{c.redesTitulo}</h2><p>{c.redesTexto}</p><a className="button" href="https://www.instagram.com/uncerrodehistorias/" target="_blank" rel="noreferrer">Visitar Instagram →</a></div></section></InsidePage>; }
