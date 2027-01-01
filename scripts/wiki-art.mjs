// Downloads any missing pathway symbols, potions and characters from wiki.gg. Needs uv and ImageMagick.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { loadPathways } from '../src/content/pathways.ts';

const wiki = fileURLToPath(new URL('../.agents/skills/wiki-gg-api/wiki.py', import.meta.url));
const art = new URL('../src/art/', import.meta.url);
const records = new URL('../src/content/beyonder-items/', import.meta.url);
const pathwayRecords = new URL('../src/content/pathways/', import.meta.url);
const pathways = loadPathways(Object.fromEntries(readdirSync(pathwayRecords)
  .map((file) => [file, readFileSync(new URL(file, pathwayRecords), 'utf8')])));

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

const wanted = [];
function want(title, path, process) {
  const target = new URL(path, art);
  if (!existsSync(target)) wanted.push({ title, path, target, process });
}
const shrink = (geometry) => (source, target) => magick(source, '-resize', geometry, '-define', 'webp:method=6', '-quality', '85', target);

for (const { id, name } of pathways) {
  want(`${name} Symbol2.png`, `pathways/${id}/symbols/color.webp`, shrink('320x>'));
  want(`${name} Symbol3.png`, `pathways/${id}/symbols/line.webp`, shrink('320x>'));
}
for (const file of readdirSync(records, { recursive: true }).filter((file) => file.endsWith('.yaml'))) {
  const path = file.replaceAll('\\', '/');
  const recipe = parse(readFileSync(new URL(path, records), 'utf8')).canon?.potion;
  if (!recipe) continue;
  const pathway = pathways.find(({ id }) => id === recipe.pathway.replaceAll('_', '-'));
  const sequence = recipe.targetSequence;
  const title = `Potion - ${pathway.name} Sequence ${sequence} - ${sequence === 0 ? pathway.name : pathway.sequences[sequence]}.png`;
  want(title, `beyonder-items/${path.replace(/\.yaml$/, '.webp')}`, shrink('428x>'));
}
for (const { id, character } of pathways) {
  if (!character) continue;
  const { name, frame } = character;
  const path = `pathways/${id}/character.webp`;
  const grade = (source, target) => gradeCharacter(source, target, frame);
  const cutout = new URL(`pathways/${id}/character-cutout.png`, art);
  const original = new URL(`pathways/${id}/character.png`, art);
  const local = [cutout, original].find((file) => existsSync(file));
  if (!local) want(`${name} Official Crop.png`, path, grade);
  else if (!existsSync(new URL(path, art))) grade(fileURLToPath(local), fileURLToPath(new URL(path, art)));
}

if (wanted.length) {
  const folder = await mkdtemp(join(tmpdir(), 'wiki-art-'));
  const output = execFileSync('uv', ['run', wiki, 'image', ...wanted.map(({ title }) => title), '--download', folder],
    { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'inherit'] });
  const files = new Map(JSON.parse(output).map((page) => [page.title.replace('File:', ''), page.path]));
  for (const { title, path, target, process } of wanted) {
    if (!files.get(title)) throw new Error(`No wiki image for ${path}: ${title}`);
    await mkdir(new URL('.', target), { recursive: true });
    process(files.get(title), fileURLToPath(target));
    console.log(path);
  }
  await rm(folder, { recursive: true });
}
