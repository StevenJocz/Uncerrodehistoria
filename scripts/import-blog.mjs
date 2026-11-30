import { mkdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';

const slugs = [
  'reyes-verdes-del-vibra-positivo-al-estudio-con-est%C3%ADmulo-de-bello',
  'la-casa-teatro-tecoc-celebra-su-aniversario-43',
  'becas-hasta-del-70%25-en-cesde-para-afiliados-comfama-en-bello',
  'el-quitasol-caminar-lo-que-amamos',
  'donde-iba-a-haber-cemento-crecieron-tomates-y-comunidad',
  '21-grupos-cinco-d%C3%ADas-entrada-libre-as%C3%AD-se-vivir%C3%A1-la-semana-del',
  'este-viernes-el-campo-de-bello-llega-al-parque',
  'huerta-comunitaria-oro-azul-tierra-cultura-y-resistencia-verde',
  'juventud-una-huerta-urbana-y-mucho-compromiso-ciudadano',
  'artistas-denuncian-retrasos-en-pagos-de-la-alcald%C3%ADa-de-bello',
  'la-escuela-de-m%C3%BAsica-de-bello-abri%C3%B3-convocatoria-para-quienes-qui',
  'los-nuevos-canticuentos-llegan-al-norte-del-valle-de-aburr%C3%A1',
  'festival-hatoviejo-cotrafa-38-a%C3%B1os-ya-se-encuentran-disponibles',
  '%E2%80%9Cmujeres-en-la-calle-y-en-la-escena%E2%80%9D',
  'bellocicleta-13-a%C3%B1os-pedaleando-una-ciudad-distinta',
  '263-vendedores-informales-de-bello-recibieron-su-carn%C3%A9',
  'activa-el-modopoli',
  'bello-registra-cerca-de-320-especies-de-aves',
  'abierta-la-convocatoria-para-el-concurso-de-literatura-%E2%80%9Clos-sue%C3%B1o',
];

function extractObject(html) {
  const marker = '"post":{"blogId"';
  const start = html.indexOf(marker);
  if (start < 0) throw new Error('No se encontró el contenido del artículo');
  const from = start + '"post":'.length;
  let depth = 0, quoted = false, escaped = false;
  for (let i = from; i < html.length; i++) {
    const ch = html[i];
    if (quoted) { if (escaped) escaped = false; else if (ch === '\\') escaped = true; else if (ch === '"') quoted = false; }
    else if (ch === '"') quoted = true;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) return JSON.parse(html.slice(from, i + 1));
  }
  throw new Error('Datos incompletos');
}

await mkdir('public/blog', { recursive: true });
await mkdir('src/content', { recursive: true });
const posts = [];
for (const [index, slug] of slugs.entries()) {
  const url = `https://uncerrodehistorias.com/blog-1/f/${slug}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status}: ${url}`);
  const post = extractObject(await response.text());
  const content = JSON.parse(post.fullContent);
  const images = new Map();
  async function saveImage(source) {
    if (!source) return null;
    const absolute = source.startsWith('//') ? `https:${source}` : source;
    if (!absolute.startsWith('https://img1.wsimg.com/')) return null;
    if (images.has(absolute)) return images.get(absolute);
    const imageResponse = await fetch(absolute);
    if (!imageResponse.ok) throw new Error(`No se pudo descargar ${absolute}: ${imageResponse.status}`);
    const mime = imageResponse.headers.get('content-type') || '';
    const ext = mime.includes('png') ? '.png' : mime.includes('webp') ? '.webp' : '.jpg';
    const filename = `${String(index + 1).padStart(2, '0')}-${images.size + 1}${ext}`;
    await writeFile(`public/blog/${filename}`, Buffer.from(await imageResponse.arrayBuffer()));
    const local = `/blog/${filename}`;
    images.set(absolute, local);
    return local;
  }
  const image = await saveImage(post.featuredImage);
  for (const entity of Object.values(content.entityMap || {})) {
    if (entity.type === 'IMAGE' && entity.data?.src) entity.data.localSrc = await saveImage(entity.data.src);
  }
  posts.push({ slug: decodeURIComponent(post.slug), title: post.title, date: post.date, categories: post.categories || [], excerpt: post.content, image, blocks: content.blocks, entities: content.entityMap, originalUrl: url });
  console.log(`${index + 1}/${slugs.length}: ${post.title} (${content.blocks.length} bloques, ${images.size} imágenes)`);
}
await writeFile('src/content/posts.json', `${JSON.stringify(posts, null, 2)}\n`);
console.log(`Importadas ${posts.length} publicaciones.`);
