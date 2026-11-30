import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin-auth';
import { isCollection } from '@/lib/admin-content';
import { getDatabase } from '@/lib/database';
import { logoutAction } from '../actions';

const labels = { posts: 'Publicaciones', exhibition: 'Exposición fotográfica', cafes: 'Ruta de Café', copy: 'Textos de las páginas' };
export default async function CollectionPage({ params, searchParams }: { params: Promise<{ collection: string }>; searchParams: Promise<{ error?: string; guardado?: string; eliminado?: string }> }) {
  await requireAdmin();
  const { collection } = await params;
  if (!isCollection(collection)) notFound();
  const notice = await searchParams;
  const db = await getDatabase();
  const result = await db.query<{ id: string; data: { title?: string; nombre?: string }; updated_at: Date }>('SELECT id,data,updated_at FROM cms_content WHERE collection=$1 ORDER BY id', [collection]);
  return <main className="admin"><header className="admin-head"><div><Link href="/admin">← Administración</Link><h1>{labels[collection]}</h1></div><div>{collection !== 'copy' && <Link className="admin-button" href={`/admin/${collection}/nuevo`}>Añadir contenido</Link>}<form action={logoutAction}><button className="admin-link">Cerrar sesión</button></form></div></header>{notice.error && <p className="admin-error" role="alert">{notice.error === 'duplicado' ? 'Ya existe un elemento con ese identificador.' : notice.error === 'noexiste' ? 'El elemento ya no existe.' : 'El contenido no es válido. Revisa los datos y vuelve a intentarlo.'}</p>}{(notice.guardado || notice.eliminado) && <p className="admin-success" role="status">{notice.guardado ? 'Contenido guardado.' : 'Contenido eliminado.'}</p>}<div className="admin-list">{result.rows.map(row => <Link key={row.id} href={`/admin/${collection}/${encodeURIComponent(row.id)}`}><strong>{row.data.title || row.data.nombre || row.id}</strong><span>Editar →</span></Link>)}</div>{!result.rows.length && <p>Aún no hay elementos en esta sección.</p>}</main>;
}
