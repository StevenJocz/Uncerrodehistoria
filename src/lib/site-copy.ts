import defaults from '@/content/site-copy.json';
import { databaseConfigured, getDatabase } from './database';
export type CopyKey = keyof typeof defaults;
export type HomeCopy = (typeof defaults)['inicio'];
export async function getCopy<K extends CopyKey>(key: K): Promise<(typeof defaults)[K]> {
  if (!databaseConfigured()) { if (process.env.NODE_ENV === 'production') throw new Error('La base de datos no está configurada.'); return defaults[key]; }
  const db = await getDatabase();
  const result = await db.query<{ data: (typeof defaults)[K] }>('SELECT data FROM cms_content WHERE collection=$1 AND id=$2', ['copy', key]);
  return result.rows[0]?.data ?? defaults[key];
}
