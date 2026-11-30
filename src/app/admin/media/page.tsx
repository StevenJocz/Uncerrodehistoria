import Link from 'next/link';
import { requireAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/database';
import { uploadImage } from '../actions';

export const dynamic = 'force-dynamic';
export default async function MediaPage({ searchParams }: { searchParams: Promise<{ error?: string; subido?: string }> }) {
  await requireAdmin();
  const notice = await searchParams;
  const db = await getDatabase();
  const result = await db.query<{ id: string; name: string }>('SELECT id,name FROM cms_media ORDER BY created_at DESC LIMIT 200');
  return <main className="admin"><header className="admin-head"><div><Link href="/admin">← Administración</Link><h1>Imágenes</h1></div></header><p>Sube imágenes JPG, PNG o WebP de hasta 5 MB. Se guardan en la base de datos.</p>{notice.error && <p className="admin-error" role="alert">{notice.error === 'formato' ? 'El archivo debe ser JPG, PNG o WebP.' : 'El archivo debe pesar entre 1 byte y 5 MB.'}</p>}{notice.subido && <p className="admin-success" role="status">Imagen guardada. Copia su dirección desde la lista para usarla en el contenido.</p>}<form action={uploadImage} className="admin-form"><label>Seleccionar imagen<input type="file" name="image" accept="image/jpeg,image/png,image/webp" required/></label><button type="submit">Subir imagen</button></form><div className="admin-media">{result.rows.map(item => <article key={item.id}><img src={`/media/${item.id}`} alt=""/><strong>{item.name}</strong><label>Dirección de la imagen<input readOnly value={`/media/${item.id}`} onFocus={undefined}/></label></article>)}</div></main>;
}
