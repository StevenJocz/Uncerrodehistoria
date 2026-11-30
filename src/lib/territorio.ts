import exhibition from '@/content/exhibition.json';
import cafes from '@/content/cafes.json';
import { databaseConfigured, listContent } from './database';

export type ExhibitionItem = (typeof exhibition)[number];
export type Cafe = (typeof cafes)[number];
async function getItems<T>(collection: string, fallback: T[]): Promise<T[]> {
  if (!databaseConfigured()) { if (process.env.NODE_ENV === 'production') throw new Error('La base de datos no está configurada.'); return fallback; }
  return listContent<T>(collection);
}
export const getExhibition = () => getItems<ExhibitionItem>('exhibition', exhibition);
export const getCafes = () => getItems<Cafe>('cafes', cafes);
