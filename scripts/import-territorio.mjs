import { mkdir, writeFile } from 'node:fs/promises';

const decode = text => text.replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const getPage = async path => { const response = await fetch(`https://uncerrodehistorias.com${path}`); if (!response.ok) throw Error(`${path}: ${response.status}`); return decode(await response.text()); };
const getArray = (html, name) => { const match = html.match(new RegExp(`(?:const|var) ${name} = \\[([\\s\\S]*?)\\n\\];`)); if (!match) throw Error(`No se encontró ${name}`); return match[1]; };
const entries = text => [...text.matchAll(/\{([^{}]+)\}/g)].map(match => Object.fromEntries([...match[1].matchAll(/(\w+):\s*(?:"([^"]*)"|(\d+))/g)].map(field => [field[1], field[2] ?? Number(field[3])])));
await mkdir('public/territorio', { recursive: true });
await mkdir('src/content', { recursive: true });
const exhibition = entries(getArray(await getPage('/exposiciones'), 'participantes'));
for (const [index, item] of exhibition.entries()) {
  for (const key of ['fotoAntes', 'fotoDespues']) {
    const response = await fetch(item[key]);
    if (!response.ok) throw Error(`${item[key]}: ${response.status}`);
    const file = `exposicion-${index + 1}-${key}.jpg`;
    await writeFile(`public/territorio/${file}`, Buffer.from(await response.arrayBuffer()));
    item[key] = `/territorio/${file}`;
  }
  console.log(`Exposición: ${index + 1}/${exhibition.length}`);
}
const cafes = entries(getArray(await getPage('/ruta-de-caf%C3%A9'), 'cafes'));
const mapResponse = await fetch('https://i.imgur.com/6NpCIvn.png');
if (!mapResponse.ok) throw Error(`Mapa: ${mapResponse.status}`);
await writeFile('public/territorio/mapa-cafe.png', Buffer.from(await mapResponse.arrayBuffer()));
await writeFile('src/content/exhibition.json', `${JSON.stringify(exhibition, null, 2)}\n`);
await writeFile('src/content/cafes.json', `${JSON.stringify(cafes, null, 2)}\n`);
console.log(`Importados ${exhibition.length} participantes y ${cafes.length} cafés.`);
