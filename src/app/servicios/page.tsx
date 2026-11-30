import Link from 'next/link';
import { InsidePage } from '@/components/inside-page';
import { pageMetadata } from '@/lib/site';
import { getCopy } from '@/lib/site-copy';

export const metadata = pageMetadata('Servicios de comunicación', 'Producción audiovisual, planes de medios, pauta y cobertura de eventos culturales y comunitarios en Bello.', '/servicios');
export const dynamic = 'force-dynamic';
export default async function ServicesPage() { const c = await getCopy('servicios'); const services = [[c.servicio1Titulo,c.servicio1Texto],[c.servicio2Titulo,c.servicio2Texto],[c.servicio3Titulo,c.servicio3Texto],[c.servicio4Titulo,c.servicio4Texto],[c.servicio5Titulo,c.servicio5Texto],[c.servicio6Titulo,c.servicio6Texto]]; return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-content"><div className="service-list">{services.map(([title, copy], index) => <article key={index}><span aria-hidden="true">✳</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</div><div className="inside-callout"><h2>{c.cierreTitulo}</h2><p>{c.cierreTexto}</p><Link className="button" href="/contacto">Contactar al equipo →</Link></div></section></InsidePage>; }
