import { z } from 'zod';
import copyDefaults from '@/content/site-copy.json';

export const collections = ['posts', 'exhibition', 'cafes', 'copy'] as const;
export type Collection = typeof collections[number];
export function isCollection(value: string): value is Collection { return collections.includes(value as Collection); }
const image = z.string().max(2000).refine(value => value === '' || /^\/(?!\/)[\w/%.\-]+$/.test(value) || /^https:\/\/[^\s"'<>]+$/i.test(value), 'Usa una ruta local o una URL HTTPS.');
const id = z.string().min(1).max(180).regex(/^[\p{L}\p{N}%“”_.-]+$/u);
const range = z.object({ offset: z.number().int().nonnegative(), length: z.number().int().nonnegative(), style: z.string().optional(), key: z.number().optional() }).passthrough();
const block = z.object({ key: z.string().min(1), text: z.string().max(20000), type: z.enum(['unstyled', 'header-one', 'header-two', 'header-three', 'blockquote', 'atomic']), depth: z.number().int().nonnegative(), inlineStyleRanges: z.array(range), entityRanges: z.array(range) }).passthrough();
const post = z.object({ slug: id, title: z.string().trim().min(1).max(200), date: z.string().datetime({ offset: true }), categories: z.array(z.string().max(80)).max(20), excerpt: z.string().max(600), image: image.nullable(), blocks: z.array(block).min(1).max(500), entities: z.record(z.string(), z.object({ type: z.enum(['IMAGE', 'LINK', 'DIVIDER']), data: z.record(z.string(), z.unknown()) }).passthrough()), originalUrl: z.string().max(2000).optional() }).passthrough().superRefine((value, ctx) => {
  for (const [key, entity] of Object.entries(value.entities)) {
    if (entity.type === 'IMAGE' && !image.min(1).safeParse(entity.data.localSrc).success) ctx.addIssue({ code: 'custom', message: `Revisa la dirección de la imagen ${key}.` });
  }
  if (!value.blocks.some(item => item.type !== 'atomic' && item.text.trim())) ctx.addIssue({ code: 'custom', message: 'La publicación debe tener al menos un párrafo.' });
});
const exhibit = z.object({ nombre: z.string().min(1).max(200), anioAntes: z.string().max(100), anioActual: z.string().max(100), fotoAntes: image.min(1), fotoDespues: image.min(1), descripcion: z.string().max(5000) }).passthrough();
const cafe = z.object({ nombre: z.string().min(1).max(200), sigla: z.string().min(1).max(12), comuna: z.string().max(100), direccion: z.string().max(250), ig: z.string().regex(/^[A-Za-z0-9._]{1,30}$/), x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).passthrough();
const copy = z.record(z.string().max(100), z.string().max(5000));
export function validateDocument(collection: Collection, value: unknown) { return (collection === 'posts' ? post : collection === 'exhibition' ? exhibit : collection === 'cafes' ? cafe : copy).parse(value); }
export function validateId(value: string) { return id.parse(value); }
export function validateCopy(id: string, value: unknown) {
  if (!(id in copyDefaults)) throw new Error('Página no válida.');
  const result = copy.parse(value);
  const expected = Object.keys(copyDefaults[id as keyof typeof copyDefaults]);
  if (Object.keys(result).length !== expected.length || expected.some(key => !result[key]?.trim())) throw new Error('Completa todos los campos.');
  if (id === 'contacto' && !/^[1-9]\d{7,14}$/.test(result.whatsappNumero)) throw new Error('El número de WhatsApp debe incluir el indicativo de país, sin símbolos.');
  return result;
}
