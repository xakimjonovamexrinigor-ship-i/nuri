/**
 * Barcha JS fayllarni bitta academy-bundle.js ga birlashtiradi (GitHub uchun).
 * Ishga tushirish: node build-bundle.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const files = [
  'js/grading.js',
  'js/assessments-data.js',
  'js/phrases-data.js',
  'js/reading-texts.js',
  'js/curriculum.js',
  'js/grading-engine.js',
  'js/app.js',
];

const parts = files.map((f) => {
  const path = join(root, f);
  return `/* === ${f} === */\n${readFileSync(path, 'utf8')}`;
});

const out = join(root, 'js', 'academy-bundle.js');
writeFileSync(
  out,
  `/* Academy dashboard — single bundle for GitHub Pages. Generated ${new Date().toISOString()} */\n${parts.join('\n\n')}`,
  'utf8'
);
console.log('Wrote', out);
