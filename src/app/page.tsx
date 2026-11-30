import { Header } from '@/components/header';
import { AreaIcon } from '@/components/area-icon';
import { HeroMotion } from '@/components/hero-motion';
import { EditorialSections } from '@/components/editorial-sections';
import { getCopy } from '@/lib/site-copy';
import { preload } from 'react-dom';
export const metadata = { alternates: { canonical: '/' } };
export const dynamic = 'force-dynamic';

export default async function Home() {
  preload('/images/hero-animado.webp', { as: 'image', fetchPriority: 'high' });
  const c = await getCopy('inicio');
  const areas = [{ id: 'historias', title: c.historiasTitulo, copy: c.historiasTexto, href: '/blog' }, { id: 'agenda', title: c.agendaTitulo, copy: c.agendaTexto, href: '/agenda' }, { id: 'comunidad', title: c.comunidadTitulo, copy: c.comunidadTexto, href: '/comunidad' }];
  return <><Header/><main id="inicio"><section className="hero" aria-label="Bienvenidos"><div className="hero-copy"><h1>{c.tituloLinea1}<br/>{c.tituloLinea2}<br/>{c.tituloLinea3}</h1><div className="brush" aria-hidden="true"/><p>{c.descripcion}</p><a className="button" href="#historias">{c.boton} <span aria-hidden="true">→</span></a></div><div className="hero-art" role="img" aria-label="Collage inspirado en el cerro Quitasol de Bello y sus barrios"><HeroMotion/></div></section><div className="ribbon"><span>Memoria</span><b>·</b><span>Barrio</span><b>·</b><span>Cultura</span><b>·</b><span>Encuentros</span></div><section className="areas" aria-label="Explora el proyecto">{areas.map(area => <article className="area" id={area.id} key={area.id}><div className={`area-image ${area.id}`} role="img" aria-label={`Imagen ilustrativa de ${area.title.toLowerCase()}`}/><div className="area-copy"><AreaIcon name={area.id}/><h2>{area.title}</h2><p>{area.copy}</p><a href={area.href} aria-label={`Conoce más sobre ${area.title.toLowerCase()}`}>→</a></div></article>)}</section><EditorialSections copy={c}/><section className="about" id="cerro"><div><p className="eyebrow">{c.cerroEtiqueta}</p><h2>{c.cerroTitulo}</h2></div><div><p>{c.cerroTexto}</p><a className="button" href="https://www.instagram.com/uncerrodehistorias/" target="_blank" rel="noreferrer">Encuéntranos en Instagram <span aria-hidden="true">→</span></a></div></section></main></>;
}
