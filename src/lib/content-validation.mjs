export function validatePost(input) {
  const slug = String(input.slug || '').trim();
  const title = String(input.title || '').trim();
  const date = String(input.date || '').trim();
  const image = String(input.image || '').trim();
  const paragraphs = String(input.paragraphs || '').split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  const categories = String(input.categories || '').split(',').map(part => part.trim()).filter(Boolean);
  if (!slug || slug.length > 180 || !/^[\p{L}\p{N}%“”_-]+$/u.test(slug)) throw new Error('La dirección debe contener solo letras, números y guiones.');
  if (!title || title.length > 200) throw new Error('Escribe un título de hasta 200 caracteres.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T12:00:00Z`))) throw new Error('Selecciona una fecha válida.');
  if (image && !/^\/(?!\/)[a-zA-Z0-9/_\.%-]+$/.test(image) && !/^https:\/\//i.test(image)) throw new Error('La imagen debe ser una ruta local o una URL HTTPS.');
  if (!paragraphs.length || paragraphs.join('').length > 100000) throw new Error('Escribe el contenido de la publicación.');
  return { slug, title, date, image: image || null, paragraphs, categories, excerpt: String(input.excerpt || '').trim().slice(0, 400) };
}
