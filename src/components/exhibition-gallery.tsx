'use client';
import { useState } from 'react';
import type { PointerEvent } from 'react';
import type { ExhibitionItem } from '@/lib/territorio';

export function ExhibitionGallery({ exhibition, credit }: { exhibition: ExhibitionItem[]; credit: string }) {
  const [selected, setSelected] = useState(0);
  const [position, setPosition] = useState(50);
  const item = exhibition[selected];
  if (!item) return <p>La exposición no tiene fotografías disponibles.</p>;
  function updatePosition(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0) setPosition(Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)));
  }
  return <div className="gallery"><div className="gallery-heading"><div><p className="eyebrow">Antes y después</p><h2>{item.nombre}</h2></div><p>{item.anioAntes} — {item.anioActual}</p></div><div className="compare-frame" onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); updatePosition(event); }} onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) updatePosition(event); }}><img src={item.fotoAntes} alt={`Antes: ${item.nombre}`} draggable={false}/><div className="compare-after" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><img src={item.fotoDespues} alt={`Después: ${item.nombre}`} draggable={false}/></div><span className="compare-divider" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></span><span className="compare-label before-label">Antes</span><span className="compare-label after-label">Después</span></div><label className="compare-control">Arrastra la línea o usa el control para comparar<input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Comparar las fotografías de antes y después"/></label><p className="gallery-description">{item.descripcion}</p><div className="gallery-picker" aria-label="Seleccionar fotografía">{exhibition.map((entry, index) => <button key={entry.nombre} type="button" aria-pressed={selected === index} onClick={() => { setSelected(index); setPosition(50); }}><span>{String(index + 1).padStart(2, '0')}</span>{entry.nombre}</button>)}</div><p className="gallery-credit">{credit}</p></div>;
}

