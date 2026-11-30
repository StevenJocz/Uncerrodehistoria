'use client';
import { useState } from 'react';
import { validateCopy, validateDocument, validateId, type Collection } from '@/lib/admin-content';
import { saveDocument } from './actions';

type Block = { key: string; text: string; type: string; depth: number; inlineStyleRanges: unknown[]; entityRanges: { key: number; offset?: number; length?: number }[]; [key: string]: unknown };
type Entity = { type: string; data: Record<string, unknown> };
type Document = { [key: string]: unknown; blocks?: Block[]; entities?: Record<string, Entity> };
const fields: Record<'exhibition' | 'cafes', { key: string; label: string; type?: string }[]> = {
  exhibition: [{ key: 'nombre', label: 'Lugar y participante' }, { key: 'anioAntes', label: 'Año de la foto anterior' }, { key: 'anioActual', label: 'Año de la foto actual' }, { key: 'fotoAntes', label: 'Imagen anterior (ruta o URL HTTPS)' }, { key: 'fotoDespues', label: 'Imagen actual (ruta o URL HTTPS)' }, { key: 'descripcion', label: 'Descripción', type: 'textarea' }],
  cafes: [{ key: 'nombre', label: 'Nombre del café' }, { key: 'sigla', label: 'Sigla del mapa' }, { key: 'comuna', label: 'Comuna' }, { key: 'direccion', label: 'Dirección' }, { key: 'ig', label: 'Usuario de Instagram, sin @' }, { key: 'x', label: 'Posición horizontal en el mapa (%)', type: 'number' }, { key: 'y', label: 'Posición vertical en el mapa (%)', type: 'number' }],
};
export function DocumentEditor({ collection, initial, initialId, isNew }: { collection: Collection; initial: Document; initialId: string; isNew: boolean }) {
  const [data, setData] = useState<Document>(initial);
  const [id, setId] = useState(initialId);
  const [error, setError] = useState('');
  const [categoriesText, setCategoriesText] = useState(Array.isArray(initial.categories) ? initial.categories.join(', ') : '');
  const set = (key: string, value: unknown) => setData(current => ({ ...current, [key]: value }));
  const field = (key: string, label: string, type = 'text') => <label key={key}>{label}{type === 'textarea' ? <textarea value={String(data[key] ?? '')} rows={4} onChange={e => set(key, e.target.value)}/> : <input type={type} value={String(data[key] ?? '')} onChange={e => set(key, type === 'number' ? Number(e.target.value) : e.target.value)}/>}</label>;
  function updateBlock(index: number, text: string) {
    const block = data.blocks?.[index];
    if (!block || block.text === text) return;
    if ((block.inlineStyleRanges.length || block.entityRanges.length) && !window.confirm('Al editar este párrafo se quitarán sus estilos y enlaces originales. ¿Continuar?')) return;
    setData(current => ({ ...current, blocks: (current.blocks || []).map((entry, i) => i === index ? { ...entry, text, inlineStyleRanges: [], entityRanges: [] } : entry) }));
  }
  function setImage(key: string, value: string) {
    setData(current => ({ ...current, entities: { ...current.entities, [key]: { ...current.entities![key], data: { ...current.entities![key].data, localSrc: value } } } }));
  }
  function addImage() {
    const keys = Object.keys(data.entities || {}).map(Number).filter(Number.isFinite);
    const key = String(keys.length ? Math.max(...keys) + 1 : 0);
    setData(current => ({ ...current, entities: { ...current.entities, [key]: { type: 'IMAGE', data: { localSrc: '' } } }, blocks: [...(current.blocks || []), { key: crypto.randomUUID(), text: ' ', type: 'atomic', depth: 0, inlineStyleRanges: [], entityRanges: [{ key: Number(key), offset: 0, length: 1 }] }] }));
  }
  return <form action={saveDocument} className="admin-form" onSubmit={event => {
    try { validateId(id); const parsed = validateDocument(collection, data); if (collection === 'copy') validateCopy(id, parsed); if (collection === 'posts' && 'slug' in parsed && parsed.slug !== id) throw new Error('La dirección debe coincidir con el identificador.'); setError(''); }
    catch (problem) { event.preventDefault(); setError(problem instanceof Error ? problem.message : 'Revisa los datos.'); }
  }}>
    <input type="hidden" name="collection" value={collection}/><input type="hidden" name="mode" value={isNew ? 'create' : 'edit'}/><input type="hidden" name="data" value={JSON.stringify(data)}/>
    {error && <p className="admin-error" role="alert">{error}</p>}
    <label>Identificador<input name="id" value={id} onChange={e => { setId(e.target.value); if (collection === 'posts' && isNew) set('slug', e.target.value); }} readOnly={!isNew} required maxLength={180}/></label>
    {isNew && <p>Usa un identificador corto y único, sin espacios. Una vez creado no se puede cambiar.</p>}
    {collection === 'posts' ? <>
      {field('title', 'Título')}{field('excerpt', 'Resumen', 'textarea')}
      <label>Fecha<input type="date" value={String(data.date || '').slice(0, 10)} onChange={e => set('date', `${e.target.value}T17:00:00.000Z`)}/></label>
      <label>Categorías, separadas por comas<input value={categoriesText} onChange={e => { setCategoriesText(e.target.value); set('categories', e.target.value.split(',').map(x => x.trim()).filter(Boolean)); }}/></label>
      {field('image', 'Imagen principal (ruta o URL HTTPS)')}<h2>Contenido</h2>
      <p>Las imágenes, estilos y enlaces originales se conservan. Al editar un párrafo con formato se pedirá confirmación antes de quitarlo.</p>
      {(data.blocks || []).map((block, index) => {
        const entityKey = String(block.entityRanges?.[0]?.key);
        const entity = data.entities?.[entityKey];
        return <div key={block.key} className="admin-block">{block.type === 'atomic' ? entity?.type === 'IMAGE' ? <label>Imagen del artículo (ruta o URL HTTPS)<input value={String(entity.data.localSrc || '')} onChange={e => setImage(entityKey, e.target.value)}/></label> : <p className="admin-block-note">Separador original</p> : <label>{block.type.startsWith('header') ? 'Subtítulo' : 'Párrafo'}<textarea rows={4} value={block.text} onChange={e => updateBlock(index, e.target.value)}/></label>}<button type="button" className="admin-link" onClick={() => set('blocks', (data.blocks || []).filter((_, i) => i !== index))}>Quitar este bloque</button></div>;
      })}
      <div className="admin-inline"><button type="button" className="admin-secondary" onClick={() => set('blocks', [...(data.blocks || []), { key: crypto.randomUUID(), text: '', type: 'unstyled', depth: 0, inlineStyleRanges: [], entityRanges: [] }])}>Añadir párrafo</button><button type="button" className="admin-secondary" onClick={addImage}>Añadir imagen</button><a href="/admin/media" target="_blank" rel="noreferrer">Abrir biblioteca de imágenes ↗</a></div>
    </> : collection === 'copy' ? Object.keys(data).map(key => field(key, key.replace(/([A-Z])/g, ' $1').replace(/^./, letter => letter.toUpperCase()), String(data[key] || '').length > 90 ? 'textarea' : 'text')) : fields[collection].map(item => field(item.key, item.label, item.type))}
    <button type="submit">Guardar cambios</button>
  </form>;
}
