import { InsidePage } from '@/components/inside-page';
import { getCafes } from '@/lib/territorio';
import { getCopy } from '@/lib/site-copy';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Ruta de Café en Bello', 'Explora el mapa y conoce los cafés de Bello, Antioquia, en la Ruta de Café de Un Cerro de Historias.', '/ruta-de-cafe');
export const dynamic = 'force-dynamic';
export default async function CoffeePage() { const [cafes, c] = await Promise.all([getCafes(), getCopy('ruta')]); return <InsidePage eyebrow={c.etiqueta} title={c.titulo} intro={c.introduccion}><section className="inside-content"><div className="coffee-map"><img src="/territorio/mapa-cafe.png" alt="Mapa ilustrado de la Ruta de Café en Bello"/><div className="coffee-markers">{cafes.map(cafe => <a key={cafe.sigla} href={`https://www.instagram.com/${cafe.ig}/`} target="_blank" rel="noreferrer" style={{ left: `${cafe.x}%`, top: `${cafe.y}%` }} aria-label={`${cafe.nombre}, ${cafe.direccion}; abrir Instagram`} title={`${cafe.nombre} · ${cafe.direccion}`}>{cafe.sigla}</a>)}</div></div><p className="coffee-note">{c.ayuda}</p><div className="coffee-list">{cafes.map(cafe => <a key={cafe.sigla} href={`https://www.instagram.com/${cafe.ig}/`} target="_blank" rel="noreferrer"><span>{cafe.sigla}</span><div><h2>{cafe.nombre}</h2><p>{cafe.direccion}</p><small>{cafe.comuna}</small></div><strong aria-hidden="true">↗</strong></a>)}</div></section></InsidePage>; }

