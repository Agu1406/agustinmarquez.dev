/**
 * Limpia JavaDoc HTML + URL en todo src/ev1|ev2|ev3 (teoria + ejercicios).
 * Uso: node scripts/limpiar-javadoc-ev123.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

function walkJava(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "practicas") continue; // híbrido: no barrido ciego de prácticas
      walkJava(full, out);
    } else if (entry.name.endsWith(".java")) out.push(full);
  }
  return out;
}

function cleanJavadocBody(block) {
  let s = block;
  s = s.replaceAll("https://www.agustinmarquez.dev", "https://agustinmarquez.dev");
  s = s.replace(/<p>\s*<b>(OBJETIVO|SOLUCIÓN|SOLUCION|CONTENIDO|OBJETIVO PEDAGÓGICO):?<\/b>\s*/gi, "$1: ");
  s = s.replace(/<p>\s*<b>([^<:]+):?<\/b>\s*/gi, "$1: ");
  s = s.replace(/<\/?ul>/gi, "");
  s = s.replace(/<li>\s*/gi, "- ");
  s = s.replace(/<\/li>/gi, "");
  s = s.replace(/<\/?b>/gi, "");
  s = s.replace(/<\/?em>/gi, "");
  s = s.replace(/<\/?strong>/gi, "");
  s = s.replace(/<\/?i>/gi, "");
  s = s.replace(/<br\s*\/?>/gi, "");
  s = s.replace(/<\/?p>/gi, "");
  s = s.replace(/<\/?pre>/gi, "");
  s = s.replace(/<sup>([^<]*)<\/sup>/gi, "^$1");
  return s;
}

function transformFile(content) {
  return content.replace(/\/\*\*[\s\S]*?\*\//g, cleanJavadocBody);
}

let changed = 0;
const files = [];
for (const ev of ["ev1", "ev2", "ev3"]) walkJava(path.join(src, ev), files);
for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  const after = transformFile(before).replaceAll("\r\n", "\n").replaceAll("\r", "\n");
  if (after !== before.replaceAll("\r\n", "\n").replaceAll("\r", "\n") || before.includes("\r")) {
    fs.writeFileSync(file, after, "utf8");
    changed++;
  }
}
console.log("Archivos modificados:", changed, "de", files.length);
