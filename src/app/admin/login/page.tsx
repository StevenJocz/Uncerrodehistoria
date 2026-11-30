import { redirect } from 'next/navigation';
import { hasSession } from '@/lib/admin-auth';
import { loginAction } from '../actions';
import '../admin.css';

export const metadata = { title: 'Acceso administrativo', robots: { index: false, follow: false } };
export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await hasSession()) redirect('/admin');
  const { error } = await searchParams;
  return <main className="admin-login"><form action={loginAction} className="admin-login-card"><p>Un Cerro de Historias</p><h1>Administración</h1><p>Ingresa para gestionar el contenido.</p>{error && <p className="admin-error" role="alert">{error === 'config' ? 'No se pudo acceder. Revisa la configuración de la base de datos y las credenciales del servidor.' : 'Datos incorrectos o acceso temporalmente bloqueado. Inténtalo más tarde.'}</p>}<label>Usuario<input name="username" autoComplete="username" required maxLength={200}/></label><label>Contraseña<input name="password" type="password" autoComplete="current-password" required maxLength={1000}/></label><button type="submit">Ingresar</button><a href="/">Volver a la página</a></form></main>;
}
