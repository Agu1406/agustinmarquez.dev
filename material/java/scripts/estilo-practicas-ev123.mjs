/**
 * Pasada estilo aula en practicas (EV1-EV3) .java bajo carpeta practicas.
 * Scanner sc/scanner/input -> teclado; quita close; for i/j/k tipicos -> indice/columna/paso.
 * Uso: node scripts/estilo-practicas-ev123.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
let changed = 0;
let skippedExam = 0;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".java") && p.includes(`${path.sep}practicas${path.sep}`)) out.push(p);
  }
  return out;
}

function transform(code, filePath) {
  const isExam =
    /examen|convocatoria|pruebaslibres|enunciado/i.test(filePath) ||
    /u08examenes/i.test(filePath);
  let s = code;
  const before = s;

  // close()
  s = s.replace(/^\s*teclado\.close\(\);\s*\r?\n/gm, "");
  s = s.replace(/^\s*scanner\.close\(\);\s*\r?\n/gm, "");
  s = s.replace(/^\s*sc\.close\(\);\s*\r?\n/gm, "");
  s = s.replace(/^\s*input\.close\(\);\s*\r?\n/gm, "");

  // Scanner renames (variable declarations and uses)
  s = s.replace(/\bScanner\s+sc\b/g, "Scanner teclado");
  s = s.replace(/\bScanner\s+scanner\b/g, "Scanner teclado");
  s = s.replace(/\bScanner\s+input\b/g, "Scanner teclado");
  // common use sites if declaration was renamed
  s = s.replace(/\bsc\.(next|nextLine|nextInt|nextDouble|hasNext)/g, "teclado.$1");
  s = s.replace(/\bscanner\.(next|nextLine|nextInt|nextDouble|hasNext)/g, "teclado.$1");
  s = s.replace(/\binput\.(next|nextLine|nextInt|nextDouble|hasNext)/g, "teclado.$1");

  if (!isExam) {
    s = s.replace(
      /for\s*\(\s*int\s+i\s*=\s*([^;]+);\s*i\s*([<>=!]+)\s*([^;]+);\s*(i\+\+|i--|i\s*\+=\s*[^)]+)/g,
      "for (int indice = $1; indice $2 $3; $4".replace(/i\+\+/g, "indice++").replace(/i--/g, "indice--").replace(/i\s*\+=/g, "indice +="),
    );
    // fallback header-only if pattern didn't match (then fix body uses of i carefully is skipped)
    s = s.replace(
      /for\s*\(\s*int\s+i\s*=\s*([^;]+);\s*i\s*([<>=!]+)\s*([^;]+);\s*i\+\+/g,
      "for (int indice = $1; indice $2 $3; indice++",
    );
    s = s.replace(
      /for\s*\(\s*int\s+j\s*=\s*([^;]+);\s*j\s*([<>=!]+)\s*([^;]+);\s*j\+\+/g,
      "for (int columna = $1; columna $2 $3; columna++",
    );
    s = s.replace(
      /for\s*\(\s*int\s+k\s*=\s*([^;]+);\s*k\s*([<>=!]+)\s*([^;]+);\s*k\+\+/g,
      "for (int paso = $1; paso $2 $3; paso++",
    );
  } else {
    skippedExam++;
  }

  return s;
}

const files = [];
for (const ev of ["ev1", "ev2", "ev3"]) walk(path.join(src, ev), files);

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  const after = transform(before, file);
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    changed++;
  }
}

console.log(`practicas java=${files.length} modified=${changed} exam_skip_loops≈${skippedExam}`);
