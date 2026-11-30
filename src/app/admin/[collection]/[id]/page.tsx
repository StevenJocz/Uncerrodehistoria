import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin-auth';
import { isCollection } from '@/lib/admin-content';
import { getDatabase } from '@/lib/database';
import { deleteDocument } from '../../actions';
import { DeleteButton } from '../../delete-button';
import { DocumentEditor } from '../../document-editor';

const examples = {
  posts: { slug: 'nueva-historia', title: '', date: '2026-01-01T12:00:00.000Z', categories: [], excerpt: '', image: null, blocks: [{ key: 'inicio', text: '', type: 'unstyled', depth: 0, inlineStyleRanges: [], entityRanges: [] }], entities: {} },
  exhibition: { nombre: '', anioAntes: '', anioActual: '', fotoAntes: '/territorio/foto-antes.jpg', fotoDespues: '/territorio/foto-despues.jpg', descripcion: '' },
  cafes: { nombre: '', sigla: '', comuna: '', direccion: '', ig: '', x: 50, y: 50 },
  copy: {},
};
export default async function EditPage({ params }: { params: Promise<{ collection: string; id: string }> }) {
  await requireAdmin();
  const { collection, id: rawId } = await params;
  if (!isCollection(collection)) notFound();
  let id = rawId;
  try { id = decodeURIComponent(rawId); } catch { /* Un signo de porcentaje literal forma parte del identificador. */ }
  const isNew = id === 'nuevo';
  if (isNew && collection === 'copy') notFound();
  const db = await getDatabase();
  const result = isNew ? null : await db.query<{ id: string; data: unknown }>('SELECT id,data FROM cms_content WHERE collection=$1 AND id=$2', [collection, id]);
  if (!isNew && !result?.rowCount) notFound();
  const data = isNew ? examples[collection] : result!.rows[0].data;
  return <main className="admin"><header className="admin-head"><div><Link href={`/admin/${collection}`}>← Volver al listado</Link><h1>{isNew ? 'Añadir contenido' : 'Editar contenido'}</h1></div></header>{collection !== 'copy' && <p>Para las imágenes usa una ruta existente del sitio o una dirección HTTPS.</p>}<DocumentEditor collection={collection} initial={data as Record<string, unknown>} initialId={isNew ? '' : id} isNew={isNew}/>{!isNew && collection !== 'copy' && <form action={deleteDocument} className="admin-delete"><input type="hidden" name="collection" value={collection}/><input type="hidden" name="id" value={id}/><DeleteButton/></form>}</main>;
}
