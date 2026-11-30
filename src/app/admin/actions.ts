'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { login, logout, requireAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/database';
import { isCollection, validateCopy, validateDocument, validateId } from '@/lib/admin-content';
import { randomUUID } from 'node:crypto';

export async function loginAction(form: FormData) {
  const username = String(form.get('username') || '').slice(0, 200);
  const password = String(form.get('password') || '').slice(0, 1000);
  let accepted = false;
  try { accepted = await login(username, password); } catch { redirect('/admin/login?error=config'); }
  redirect(accepted ? '/admin' : '/admin/login?error=credenciales');
}
export async function logoutAction() { await logout(); redirect('/admin/login'); }
export async function saveDocument(form: FormData) {
  await requireAdmin();
  const collection = String(form.get('collection') || '');
  if (!isCollection(collection)) throw new Error('Colección no válida.');
  const raw = String(form.get('data') || '');
  if (raw.length > 500000) throw new Error('El documento es demasiado grande.');
  let id: string;
  let data: ReturnType<typeof validateDocument>;
  try {
    data = validateDocument(collection, JSON.parse(raw));
    id = validateId(String(form.get('id') || ''));
    if (collection === 'copy') { if (form.get('mode') === 'create') throw new Error('No se pueden añadir páginas desde este editor.'); data = validateCopy(id, data); }
    if (collection === 'posts' && 'slug' in data && data.slug !== id) throw new Error('La dirección debe coincidir con el identificador.');
  } catch { redirect(`/admin/${collection}?error=datos`); }
  const db = await getDatabase();
  if (form.get('mode') === 'create') {
    const result = await db.query('INSERT INTO cms_content(collection,id,data) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id', [collection, id, JSON.stringify(data)]);
    if (!result.rowCount) redirect(`/admin/${collection}?error=duplicado`);
  } else {
    const result = await db.query('UPDATE cms_content SET data=$3, updated_at=now() WHERE collection=$1 AND id=$2 RETURNING id', [collection, id, JSON.stringify(data)]);
    if (!result.rowCount) redirect(`/admin/${collection}?error=noexiste`);
  }
  revalidatePath('/', 'layout');
  redirect(`/admin/${collection}?guardado=1`);
}
export async function deleteDocument(form: FormData) {
  await requireAdmin();
  const collection = String(form.get('collection') || '');
  if (!isCollection(collection)) throw new Error('Colección no válida.');
  if (collection === 'copy') throw new Error('No se puede eliminar el texto de una página.');
  const id = validateId(String(form.get('id') || ''));
  const db = await getDatabase();
  await db.query('DELETE FROM cms_content WHERE collection=$1 AND id=$2', [collection, id]);
  revalidatePath('/', 'layout');
  redirect(`/admin/${collection}?eliminado=1`);
}
export async function uploadImage(form: FormData) {
  await requireAdmin();
  const file = form.get('image');
  if (!(file instanceof File) || file.size === 0 || file.size > 5 * 1024 * 1024) redirect('/admin/media?error=tamano');
  const bytes = Buffer.from(await file.arrayBuffer());
  const png = bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const jpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.length > 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (!png && !jpeg && !webp) redirect('/admin/media?error=formato');
  const mime = png ? 'image/png' : jpeg ? 'image/jpeg' : 'image/webp';
  const id = randomUUID();
  const db = await getDatabase();
  await db.query('INSERT INTO cms_media(id,name,mime,bytes) VALUES ($1,$2,$3,$4)', [id, file.name.slice(0, 200), mime, bytes]);
  redirect(`/admin/media?subido=${id}`);
}
