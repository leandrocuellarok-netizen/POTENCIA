import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const errors = [];
const ids = new Set();
let checkedLocal = 0;
let checkedAnchors = 0;

for (const match of html.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi)) {
  const id = match[2];
  if (ids.has(id)) errors.push(\`ID duplicado: \${id}\`);
  ids.add(id);
}

const requiredIds = ['portada', 'observatorio', 'legislativo', 'medios', 'prensa'];
for (const id of requiredIds) {
  if (!ids.has(id)) errors.push(\`Falta la sección requerida #\${id}\`);
}

for (const match of html.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi)) {
  const href = match[2].trim();
  if (href.startsWith('#')) {
    const id = decodeURIComponent(href.slice(1));
    checkedAnchors++;
    if (!ids.has(id)) errors.push(\`Ancla sin destino: \${href}\`);
  }
}

for (const match of html.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)) {
  const raw = match[2].trim();
  if (!raw || raw.startsWith('#') || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) continue;
  const pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]);
  if (!pathname) continue;
  const relative = pathname.startsWith('/') ? pathname.slice(1) : pathname;
  const target = path.resolve(root, relative);
  if (target !== root && !target.startsWith(root + path.sep)) {
    errors.push(\`Referencia local fuera del sitio: \${raw}\`);
    continue;
  }
  checkedLocal++;
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) errors.push(\`Recurso local inexistente: \${raw}\`);
}

for (const match of html.matchAll(/<a\b[^>]*\btarget\s*=\s*(["'])_blank\1[^>]*>/gi)) {
  const tag = match[0];
  const rel = tag.match(/\brel\s*=\s*(["'])(.*?)\1/i)?.[2]?.toLowerCase().split(/\s+/) ?? [];
  if (!rel.includes('noopener') || !rel.includes('noreferrer')) errors.push(\`Enlace target=_blank sin rel seguro: \${tag}\`);
}

for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
  if (!/\balt\s*=\s*(["']).*?\1/i.test(match[0])) errors.push(\`Imagen sin atributo alt: \${match[0]}\`);
}
for (const match of html.matchAll(/<iframe\b[^>]*>/gi)) {
  if (!/\btitle\s*=\s*(["']).+?\1/i.test(match[0])) errors.push(\`Iframe sin título accesible: \${match[0]}\`);
}

const requiredContent = [
  'Observatorio', 'Radar Legislativo', 'Noticias &amp; Protagonistas',
  'RADAR_METODOLOGIA.md', 'DATA_SOURCES.md', 'g9DRNV9kBlI'
];
for (const text of requiredContent) {
  if (!html.includes(text)) errors.push(\`Falta contenido o referencia requerida: \${text}\`);
}

if (errors.length) {
  console.error('Validación del sitio: ERROR');
  for (const error of errors) console.error(\`- \${error}\`);
  process.exit(1);
}

console.log('Validación del sitio: OK');
console.log(\`- \${ids.size} IDs únicos\`);
console.log(\`- \${checkedAnchors} anclas internas verificadas\`);
console.log(\`- \${checkedLocal} recursos locales verificados\`);
console.log('- enlaces externos seguros, imágenes con alt e iframe con título');
