import Link from 'next/link';
import { requireAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/database';
import { logoutAction } from './actions';

export const dynamic = 'force-dynamic';
export default async function AdminPage() {
  await requireAdmin();
  const db = await getDatabase();
  const result = await db.query<{ collection: string; count: string }>('SELECT collection, count(*)::text FROM cms_content GROUP BY collection');
  const counts = Object.fromEntries(result.rows.map(row => [row.collection, row.count]));
  return <main className="admin"><header className="admin-head"><div><p>Un Cerro de Historias</p><h1>Administración</h1></div><div><a href="/">Ver página</a><form action={logoutAction}><button className="admin-link">Cerrar sesión</button></form></div></header><p>Selecciona el contenido que deseas gestionar.</p><div className="admin-grid">{[['copy','Textos de las páginas'],['posts','Publicaciones'],['exhibition','Exposición fotográfica'],['cafes','Ruta de Café']].map(([key, label]) => <Link className="admin-card" key={key} href={`/admin/${key}`}><h2>{label}</h2><p>{counts[key] || 0} elementos</p><span>Gestionar →</span></Link>)}<Link className="admin-card" href="/admin/media"><h2>Imágenes</h2><p>Biblioteca multimedia</p><span>Gestionar →</span></Link></div></main>;
}
