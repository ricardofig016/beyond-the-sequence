import { mkdir, writeFile } from 'node:fs/promises';
import { pathwayColors } from '../src/ui/theme.ts';

const api = 'https://lordofthemysteries.fandom.com/api.php?action=query&generator=categorymembers&gcmtitle=Category:Official_Pathway_Symbols&gcmtype=file&gcmlimit=100&prop=imageinfo&iiprop=url&format=json';
const directory = new URL('../src/art/symbols/', import.meta.url);
await mkdir(directory, { recursive: true });

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status} fetching ${url}`);
  return response;
}

const entries = new Map();
let next = api;
do {
  const page = await (await get(next)).json();
  for (const file of Object.values(page.query.pages)) entries.set(file.title, file.imageinfo[0].url);
  next = page.continue && `${api}&${new URLSearchParams(page.continue)}`;
} while (next);

for (const id of Object.keys(pathwayColors)) {
  for (const [variant, style] of [[2, 'color'], [3, 'line']]) {
    const title = `file:${id.replaceAll('-', ' ')} symbol${variant}.png`;
    const entry = [...entries].find(([name]) => name.toLowerCase() === title);
    if (!entry) throw new Error(`Missing ${title}`);
    const url = new URL(entry[1]);
    url.hostname = 'images.wikia.com';
    url.pathname += '/scale-to-width-down/320';
    const image = Buffer.from(await (await get(url)).arrayBuffer());
    if (image.toString('ascii', 8, 12) !== 'WEBP') throw new Error(`Expected WebP at ${url}`);
    const folder = new URL(`${id}/`, directory);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL(`${style}.webp`, folder), image);
    console.log(entry[0], image.length);
  }
}
