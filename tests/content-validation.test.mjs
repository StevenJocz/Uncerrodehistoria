import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePost } from '../src/lib/content-validation.mjs';

test('acepta una publicación válida y limpia los campos', () => {
  const result = validatePost({ slug: '  historia-local ', title: '  Historia local  ', excerpt: ' Resumen ', date: '2026-01-01', paragraphs: 'Una historia.\n\nOtra parte.', categories: 'Cultura, Bello', image: '/blog/foto.jpg' });
  assert.equal(result.slug, 'historia-local');
  assert.equal(result.title, 'Historia local');
  assert.deepEqual(result.paragraphs, ['Una historia.', 'Otra parte.']);
  assert.deepEqual(result.categories, ['Cultura', 'Bello']);
});

test('rechaza rutas inválidas y enlaces de imagen no seguros', () => {
  assert.throws(() => validatePost({ slug: '../admin', title: 'Título', date: '2026-01-01', image: 'javascript:alert(1)', paragraphs: 'Texto' }));
  assert.throws(() => validatePost({ slug: 'noticia', title: 'Título', date: '2026-01-01', image: 'javascript:alert(1)', paragraphs: 'Texto' }));
});
