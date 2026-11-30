import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getDatabase } from './database';

const cookieName = 'cerro_admin';
function config() {
  const username = process.env.ADMIN_USERNAME || '';
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.SESSION_SECRET || '';
  if (!username || password.length < 16 || password.length > 1000 || secret.length < 32 || password.startsWith('CAMBIAR_') || secret.startsWith('CAMBIAR_')) throw new Error('Configura ADMIN_USERNAME, ADMIN_PASSWORD (16 caracteres mínimo) y SESSION_SECRET (32 caracteres mínimo).');
  return { username, password, secret: new TextEncoder().encode(secret) };
}
const equal = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
export async function login(username: string, password: string): Promise<boolean> {
  const settings = config();
  const db = await getDatabase();
  const result = await db.query<{ locked: boolean }>("INSERT INTO cms_auth_attempts(id, attempts, locked_until) VALUES ('admin', 1, NULL) ON CONFLICT (id) DO UPDATE SET attempts = CASE WHEN cms_auth_attempts.locked_until < now() THEN 1 ELSE cms_auth_attempts.attempts + 1 END, locked_until = CASE WHEN cms_auth_attempts.locked_until > now() THEN cms_auth_attempts.locked_until WHEN cms_auth_attempts.locked_until < now() THEN NULL WHEN cms_auth_attempts.attempts + 1 >= 6 THEN now() + interval '15 minutes' ELSE NULL END RETURNING locked_until > now() AS locked");
  if (result.rows[0].locked || !equal(username, settings.username) || !equal(password, settings.password)) return false;
  await db.query("DELETE FROM cms_auth_attempts WHERE id = 'admin'");
  const token = await new SignJWT({ role: 'admin' }).setProtectedHeader({ alg: 'HS256' }).setSubject(settings.username).setIssuedAt().setExpirationTime('8h').sign(settings.secret);
  (await cookies()).set(cookieName, token, { httpOnly: true, secure: process.env.ADMIN_COOKIE_SECURE !== 'false', sameSite: 'strict', path: '/', maxAge: 8 * 60 * 60 });
  return true;
}
export async function hasSession(): Promise<boolean> {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  try { const settings = config(); const { payload } = await jwtVerify(token, settings.secret, { algorithms: ['HS256'] }); return payload.sub === settings.username && payload.role === 'admin'; } catch { return false; }
}
export async function requireAdmin() { if (!await hasSession()) redirect('/admin/login'); }
export async function logout() { (await cookies()).delete(cookieName); }
