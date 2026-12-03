import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const errors = [];
const htmlFiles = [];
const requiredFiles = [
  'index.html',
  'perfil.html',
  'observatorio/index.html',
  'observatorio/metodologia.html',
  'observatorio/fuentes.html',
  'radar-legislativo/index.html',
  'medios/index.html',
  'prensa/index.html',
  'styles.css',
  'script.js',
  'assets/POTENCIA-TALERICO.-LEANDROCUELLAR.png'
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(root);

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) errors.push('Falta archivo requerido: ' + file);
}

const documents = new Map();
for (const file of htmlFiles) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set();
  for (const match of html.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi)) {
    if (ids.has(match[2])) errors.push(relative + ': ID duplicado: ' + match[2]);
    ids.add(match[2]);
  }
  documents.set(relative, { html, ids });
}

let checkedLocal = 0;
let checkedAnchors = 0;
let checkedExternal = 0;

function resolveLocal(fromFile, raw) {
  let value;
  try { value = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
  catch { errors.push(fromFile + ': URL local mal codificada: ' + raw); return null; }
  if (!value) return { file: fromFile, fragment: '' };
  let target;
  if (value.startsWith('/')) {
    if (value === '/POTENCIA' || value === '/POTENCIA/') value = '/POTENCIA/index.html';
    if (value.startsWith('/POTENCIA/')) value = value.slice('/POTENCIA/'.length);
    else value = value.slice(1);
    target = path.resolve(root, value);
  } else {
    target = path.resolve(root, path.dirname(fromFile), value);
  }
  if (target !== root && !target.startsWith(root + path.sep)) {
    errors.push(fromFile + ': referencia fuera del sitio: ' + raw);
    return null;
  }
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
  return {
    file: path.relative(root, target).split(path.sep).join('/'),
    fragment: raw.includes('#') ? decodeURIComponent(raw.split('#').slice(1).join('#')) : ''
  };
}

for (const [file, doc] of documents) {
  // Validate HTML markup only; ignore inline JavaScript strings that generate href/src attributes.
  const markup = doc.html.replace(/(<script\b[^>]*>)[\s\S]*?(<\/script>)/gi, '$1$2');
  for (const match of markup.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)) {
    const raw = match[2].trim();
    if (!raw || raw.startsWith('data:') || raw.startsWith('blob:') || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) {
      if (/^https?:\/\//i.test(raw)) checkedExternal++;
      continue;
    }
    const target = resolveLocal(file, raw);
    if (!target) continue;
    checkedLocal++;
    if (!fs.existsSync(path.join(root, target.file)) || !fs.statSync(path.join(root, target.file)).isFile()) {
      errors.push(file + ': recurso local inexistente: ' + raw);
      continue;
    }
    if (target.fragment && target.file.endsWith('.html')) {
      checkedAnchors++;
      const destination = documents.get(target.file);
      if (destination && !destination.ids.has(target.fragment)) errors.push(file + ': ancla sin destino: ' + raw);
    }
  }

  for (const match of doc.html.matchAll(/<a\b[^>]*\btarget\s*=\s*(["'])_blank\1[^>]*>/gi)) {
    const rel = match[0].match(/\brel\s*=\s*(["'])(.*?)\1/i)?.[2]?.toLowerCase().split(/\s+/) ?? [];
    if (!rel.includes('noopener') || !rel.includes('noreferrer')) errors.push(file + ': enlace target=_blank sin rel seguro');
  }
  for (const match of doc.html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=\s*(["']).*?\1/i.test(match[0])) errors.push(file + ': imagen sin atributo alt');
  }
  for (const match of doc.html.matchAll(/<iframe\b[^>]*>/gi)) {
    if (!/\btitle\s*=\s*(["']).+?\1/i.test(match[0])) errors.push(file + ': iframe sin título accesible');
  }
}

if (errors.length) {
  console.error('Validación del sitio: ERROR');
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}

console.log('Validación del sitio: OK');
console.log('- ' + htmlFiles.length + ' páginas HTML inspeccionadas');
console.log('- ' + checkedLocal + ' referencias locales verificadas');
console.log('- ' + checkedAnchors + ' anclas internas verificadas');
console.log('- ' + checkedExternal + ' enlaces externos detectados');
console.log('- enlaces seguros, imágenes con alt e iframes titulados');
