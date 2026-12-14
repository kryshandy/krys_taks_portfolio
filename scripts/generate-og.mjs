// Génère les images de partage social (Open Graph 1200×630) et l'icône Apple.
// Usage : npm run og   (les PNG produits sont versionnés dans public/)
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const PAPER = '#F2EFE8';
const INK = '#14130F';
const SIGNAL = '#FF4F1F';
const MUTED = '#787468';
const SERIF = "Georgia, 'Times New Roman', serif";
const MONO = "Consolas, 'Courier New', monospace";

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Coupe un texte en lignes d'au plus `max` caractères. */
function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max) {
      lines.push(line.trim());
      line = word;
    } else line += ' ' + word;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function frame(inner, meta) {
  const rules = Array.from({ length: 11 }, (_, i) => {
    const x = ((i + 1) * 1200) / 12;
    return `<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="${INK}" stroke-opacity="0.05"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${rules}
  <line x1="60" y1="92" x2="1140" y2="92" stroke="${INK}" stroke-width="1.5"/>
  <text x="60" y="70" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${SIGNAL}">${esc(meta[0])}</text>
  <text x="1140" y="70" text-anchor="end" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${MUTED}">${esc(meta[1])}</text>
  ${inner}
  <line x1="60" y1="548" x2="1140" y2="548" stroke="${INK}" stroke-width="1.5"/>
  <rect x="60" y="566" width="40" height="40" fill="none" stroke="${INK}" stroke-width="1.5"/>
  <text x="80" y="594" text-anchor="middle" font-family="${SERIF}" font-size="20" fill="${INK}">KH</text>
  <text x="118" y="593" font-family="${MONO}" font-size="19" letter-spacing="2" fill="${INK}">KRYSHANDY.COM</text>
  <text x="1140" y="593" text-anchor="end" font-family="${MONO}" font-size="19" letter-spacing="2" fill="${MUTED}">SYSTÈMES · RÉSEAUX · FULL STACK · ODOO</text>
</svg>`;
}

async function render(svg, out, w = 1200, h = 630) {
  await sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toFile(out);
  console.log('✓', out);
}

mkdirSync('public/og', { recursive: true });

// Image par défaut (accueil)
await render(
  frame(
    `<text x="60" y="235" font-family="${SERIF}" font-size="104" fill="${INK}">Tchuente Takodjou</text>
     <text x="60" y="360" font-family="${SERIF}" font-style="italic" font-size="104" fill="#4A473F">Krys Handy<tspan fill="${SIGNAL}" font-style="normal">.</tspan></text>
     <text x="60" y="470" font-family="${SERIF}" font-size="36" fill="${INK}">Des systèmes qui tiennent debout, même quand le réseau tombe.</text>`,
    ['§ DOSSIER TECHNIQUE', 'YAOUNDÉ · 2026']
  ),
  'public/og/default.png'
);

// Une image par projet
const dir = 'src/content/projects';
for (const file of readdirSync(dir).filter(f => f.endsWith('.md'))) {
  const src = readFileSync(join(dir, file), 'utf8');
  const field = k => (src.match(new RegExp(`^${k}:\\s*['"](.+?)['"]\\s*$`, 'm')) || [])[1] ?? '';
  const name = field('shortTitle') || field('title');
  const desc = field('description');
  const year = (src.match(/^year:\s*(\d+)/m) || [])[1] ?? '';
  const titleLines = wrap(name, 22).slice(0, 2);
  const descLines = wrap(desc, 62).slice(0, 3);
  const titleSvg = titleLines
    .map((l, i) => `<text x="60" y="${215 + i * 104}" font-family="${SERIF}" font-size="96" fill="${INK}">${esc(l)}</text>`)
    .join('');
  const descY = 215 + titleLines.length * 104 + 10;
  const descSvg = descLines
    .map((l, i) => `<text x="60" y="${descY + i * 40}" font-family="${SERIF}" font-size="28" fill="#4A473F">${esc(l)}</text>`)
    .join('');
  await render(frame(titleSvg + descSvg, ['§ DOSSIER', `TCHUENTE TAKODJOU KRYS HANDY · ${year}`]), `public/og/${file.replace(/\.md$/, '')}.png`);
}

// Icône Apple (180×180) et favicon
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="${PAPER}"/>
  <rect x="9" y="9" width="82" height="82" fill="none" stroke="${INK}" stroke-width="3"/>
  <text x="50" y="64" text-anchor="middle" font-family="${SERIF}" font-size="40" fill="${INK}">KH</text>
  <rect x="70" y="70" width="9" height="9" fill="${SIGNAL}"/>
</svg>`;
await render(icon, 'public/apple-touch-icon.png', 180, 180);
await render(icon, 'public/icon-512.png', 512, 512);
await render(icon, 'public/icon-192.png', 192, 192);
