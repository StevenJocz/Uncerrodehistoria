import 'server-only';
import { Client, Pool } from 'pg';
import initialPosts from '@/content/posts.json';
import initialExhibition from '@/content/exhibition.json';
import initialCafes from '@/content/cafes.json';
import initialCopy from '@/content/site-copy.json';

const globalDb = globalThis as typeof globalThis & { cerroPool?: Pool; cerroReady?: Promise<Pool> };
export const databaseConfigured = () => Boolean(process.env.PGHOST && process.env.PGUSER && process.env.PGDATABASE && process.env.PGPASSWORD);

async function initialize(): Promise<Pool> {
  if (!databaseConfigured()) throw new Error('Falta configurar PGHOST, PGUSER, PGPASSWORD y PGDATABASE.');
  if (process.env.PGPASSWORD!.startsWith('CAMBIAR_')) throw new Error('Configura una contraseña propia para PostgreSQL.');
  const database = process.env.PGDATABASE!;
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(database)) throw new Error('PGDATABASE debe ser un identificador PostgreSQL válido.');
  const config = { host: process.env.PGHOST, port: Number(process.env.PGPORT || 5432), user: process.env.PGUSER, password: process.env.PGPASSWORD };
  const maintenance = new Client({ ...config, database: process.env.PGMAINTENANCE_DB || 'postgres' });
  await maintenance.connect();
  try {
    const exists = await maintenance.query('SELECT 1 FROM pg_database WHERE datname = $1', [database]);
    if (!exists.rowCount) {
      try { await maintenance.query(`CREATE DATABASE "${database}"`); }
      catch (error) { if ((error as { code?: string }).code !== '42P04') throw error; }
    }
  } finally { await maintenance.end(); }
  const pool = new Pool({ ...config, database, max: 10 });
  const client = await pool.connect();
  let failed = false;
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock($1)', [143729631]);
    await client.query('CREATE TABLE IF NOT EXISTS cms_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
    await client.query('CREATE TABLE IF NOT EXISTS cms_content (collection TEXT NOT NULL, id TEXT NOT NULL, data JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (collection, id))');
    await client.query('CREATE TABLE IF NOT EXISTS cms_auth_attempts (id TEXT PRIMARY KEY, attempts INT NOT NULL, locked_until TIMESTAMPTZ)');
    await client.query('CREATE TABLE IF NOT EXISTS cms_media (id UUID PRIMARY KEY, name TEXT NOT NULL, mime TEXT NOT NULL, bytes BYTEA NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())');
    const seeded = await client.query("SELECT 1 FROM cms_meta WHERE key = 'seeded_v1'");
    if (!seeded.rowCount) {
      for (const post of initialPosts) await client.query('INSERT INTO cms_content(collection,id,data) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', ['posts', post.slug, JSON.stringify(post)]);
      for (const [index, item] of initialExhibition.entries()) await client.query('INSERT INTO cms_content(collection,id,data) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', ['exhibition', String(index + 1).padStart(3, '0'), JSON.stringify(item)]);
      for (const [index, item] of initialCafes.entries()) await client.query('INSERT INTO cms_content(collection,id,data) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', ['cafes', String(index + 1).padStart(3, '0'), JSON.stringify(item)]);
      await client.query("INSERT INTO cms_meta(key,value) VALUES ('seeded_v1','done')");
    }
    const copySeeded = await client.query("SELECT 1 FROM cms_meta WHERE key = 'seeded_copy_v1'");
    if (!copySeeded.rowCount) {
      for (const [key, value] of Object.entries(initialCopy)) await client.query('INSERT INTO cms_content(collection,id,data) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', ['copy', key, JSON.stringify(value)]);
      await client.query("INSERT INTO cms_meta(key,value) VALUES ('seeded_copy_v1','done')");
    }
    await client.query('COMMIT');
    globalDb.cerroPool = pool;
    return pool;
  } catch (error) { failed = true; await client.query('ROLLBACK'); throw error; }
  finally { client.release(); if (failed) await pool.end(); }
}

export function getDatabase(): Promise<Pool> {
  if (!globalDb.cerroReady) globalDb.cerroReady = initialize().catch(error => { delete globalDb.cerroReady; throw error; });
  return globalDb.cerroReady;
}

export async function listContent<T>(collection: string): Promise<T[]> {
  const db = await getDatabase();
  const result = await db.query<{ data: T }>('SELECT data FROM cms_content WHERE collection = $1 ORDER BY id', [collection]);
  return result.rows.map(row => row.data);
}
