// Downloads any missing pathway symbols, potions and characters. Characters need ImageMagick.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { loadPathways } from '../src/content/pathways.ts';

const api = 'https://lordofthemysteries.fandom.com/api.php?action=query&format=json&';
const art = new URL('../src/art/', import.meta.url);
const records = new URL('../src/content/beyonder-items/', import.meta.url);
const pathwayRecords = new URL('../src/content/pathways/', import.meta.url);
const pathways = loadPathways(Object.fromEntries(readdirSync(pathwayRecords)
  .map((file) => [file, readFileSync(new URL(file, pathwayRecords), 'utf8')])));

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`${response.status} fetching ${url}`);
  return response;
}

async function list(parameters, read) {
  const files = new Map();
  let next = api + parameters;
  do {
    const page = await (await get(next)).json();
    for (const [name, url] of read(page.query)) files.set(name.replaceAll('_', ' ').toLowerCase(), url);
    next = page.continue && `${api}${parameters}&${new URLSearchParams(page.continue)}`;
  } while (next);
  return files;
}

const readCategory = ({ pages }) => Object.values(pages).map((file) => [file.title.replace('File:', ''), file.imageinfo[0].url]);
const category = (name) => list(`generator=categorymembers&gcmtitle=Category:${name}&gcmtype=file&gcmlimit=200&prop=imageinfo&iiprop=url`, readCategory);

function magick(...parameters) {
  return execFileSync('magick', parameters, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
}

// The crops come from differently lit illustrations, some with a pale halo left by their old background.
function gradeCharacter(source, target, frame) {
  const upperHalf = [source, '-trim', '+repage', '-gravity', 'north', '-crop', '100%x55%+0+0', '+repage'];
  const light = Number(magick(...upperHalf, '-background', 'black', '-alpha', 'remove', '-colorspace', 'Gray', '-format', '%[fx:mean]', 'info:'));
  const coverage = Number(magick(...upperHalf, '-alpha', 'extract', '-format', '%[fx:mean]', 'info:'));
  const gamma = Math.min(1.35, Math.max(0.6, Math.log(light / coverage) / Math.log(0.33)));
  const size = frame ? `${frame.width}x${frame.height - frame.top}>` : 'x1400';
  const canvas = frame ? ['-compose', 'Over', '-background', 'none', '-gravity', 'northwest', '-splice', `0x${frame.top}`, '-extent', `${frame.width}x${frame.height}`] : [];
  magick(
    source, '-trim', '+repage', '-resize', size,
    '(', '+clone', '-alpha', 'extract', '-write', 'mpr:shape', '+delete', ')',
    '(', 'mpr:shape', '-morphology', 'Erode', 'Disk:1.5', '-blur', '0x0.7', '-write', 'mpr:edge', '+delete', ')',
    '(', 'mpr:shape', '-blur', '0x5', '-level', '50%,95%', '+level', '45%,100%', '-write', 'mpr:shade', '+delete', ')',
    '-alpha', 'off', '-gamma', String(gamma),
    'mpr:shade', '-compose', 'Multiply', '-composite',
    'mpr:edge', '-alpha', 'off', '-compose', 'CopyOpacity', '-composite',
    ...canvas,
    '-define', 'webp:method=6', '-quality', '82', target,
  );
}

async function save(source, scale, path, process) {
  const target = new URL(path, art);
  if (existsSync(target)) return;
  if (!source) throw new Error(`No wiki image for ${path}`);
  const url = new URL(source);
  // This host serves WebP; the one in the API response refuses scripted downloads.
  url.hostname = 'images.wikia.com';
  url.pathname += `/${scale}`;
  const image = Buffer.from(await (await get(url)).arrayBuffer());
  if (image.toString('ascii', 8, 12) !== 'WEBP') throw new Error(`Expected WebP at ${url}`);
  await mkdir(new URL('.', target), { recursive: true });
  if (process) {
    const original = new URL(`${target.href}.tmp.webp`);
    await writeFile(original, image);
    process(fileURLToPath(original), fileURLToPath(target));
    await rm(original);
  } else {
    await writeFile(target, image);
  }
  console.log(path);
}

const symbols = await category('Official_Pathway_Symbols');
const crops = await category('Cropped_Images');
const potions = await list('list=allimages&aiprefix=Potion_-_&ailimit=500&aiprop=url', ({ allimages }) => allimages.map(({ name, url }) => [name, url]));

for (const { id } of pathways) {
  const name = id.replaceAll('-', ' ');
  await save(symbols.get(`${name} symbol2.png`), 'scale-to-width-down/320', `pathways/${id}/symbols/color.webp`);
  await save(symbols.get(`${name} symbol3.png`), 'scale-to-width-down/320', `pathways/${id}/symbols/line.webp`);
}
for (const file of readdirSync(records, { recursive: true }).filter((file) => file.endsWith('.yaml'))) {
  const path = file.replaceAll('\\', '/');
  const recipe = parse(readFileSync(new URL(path, records), 'utf8')).canon?.potion;
  if (!recipe) continue;
  const name = recipe.pathway.replaceAll('_', ' ');
  const potion = [...potions].find(([file]) => file.startsWith(`potion - ${name} sequence ${recipe.targetSequence} -`));
  await save(potion?.[1], 'scale-to-width-down/428', `beyonder-items/${path.replace(/\.yaml$/, '.webp')}`);
}
for (const { id, character } of pathways) {
  if (!character) continue;
  const { name, frame } = character;
  const path = `pathways/${id}/character.webp`;
  const target = new URL(path, art);
  if (existsSync(target)) continue;
  const cutout = new URL(`pathways/${id}/character-cutout.png`, art);
  const original = new URL(`pathways/${id}/character.png`, art);
  const source = existsSync(cutout) ? cutout : original;
  if (existsSync(source)) {
    gradeCharacter(fileURLToPath(source), fileURLToPath(target), frame);
  } else {
    await save(crops.get(`${name} official crop.png`.toLowerCase()), 'scale-to-height-down/1600', path, gradeCharacter);
  }
}
