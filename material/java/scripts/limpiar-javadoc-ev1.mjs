/**
 * Migra JavaDoc a texto plano + URL canónica en carpetas EV1 del plan.
 * Uso: node scripts/limpiar-javadoc-ev1.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");

const dirs = [
  "ev1/ut1_fundamentosjava/u01entornojvmjdk",
  "ev1/ut1_fundamentosjava/u02tiposvariablesconversion",
  "ev1/ut2_controlflujometodos/u01operadoresybasicos",
  "ev1/ut2_controlflujometodos/u02condicionales",
  "ev1/ut2_controlflujometodos/u03bucles",
];

const extraFiles = [
  "ev1/ut3_stringsyenvolventes/teoria/U05_CompararStringsEquals.java",
];

function walkJava(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkJava(full, out);
    else if (entry.name.endsWith(".java")) out.push(full);
  }
  return out;
}

function cleanJavadocBody(block) {
  let s = block;
  s = s.replaceAll("https://www.agustinmarquez.dev", "https://agustinmarquez.dev");

  // Labeled paragraphs → plain labels
  s = s.replace(/<p>\s*<b>(OBJETIVO|SOLUCIÓN|SOLUCION|CONTENIDO|OBJETIVO PEDAGÓGICO):?<\/b>\s*/gi, "$1: ");
  s = s.replace(/<p>\s*<b>([^<:]+):?<\/b>\s*/gi, "$1: ");

  // Lists
  s = s.replace(/<\/?ul>/gi, "");
  s = s.replace(/<li>\s*/gi, "- ");
  s = s.replace(/<\/li>/gi, "");

  // Inline presentation tags
  s = s.replace(/<\/?b>/gi, "");
  s = s.replace(/<\/?em>/gi, "");
  s = s.replace(/<\/?strong>/gi, "");
  s = s.replace(/<\/?i>/gi, "");
  s = s.replace(/<br\s*\/?>/gi, "");
  s = s.replace(/<\/?p>/gi, "");
  s = s.replace(/<\/?pre>/gi, "");
  s = s.replace(/<sup>([^<]*)<\/sup>/gi, "^$1");

  // Collapse leftover blank comment lines with only *
  s = s.replace(/(^\s*\*\s*\r?\n){3,}/gm, " *\n *\n");

  return s;
}

function transformFile(content) {
  return content.replace(/\/\*\*[\s\S]*?\*\//g, cleanJavadocBody);
}

function stripU01PendienteSkeleton(content, filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (!norm.includes("/u01entornojvmjdk/ejercicios/pendientes/")) return content;
  // Keep package + first javadoc only; drop class/main
  const match = content.match(
    /^(package\s+[^;]+;\s*)(\/\*\*[\s\S]*?\*\/)\s*/m,
  );
  if (!match) return content;
  return `${match[1]}\n${match[2].trim()}\n`;
}

let changed = 0;
const files = [];
for (const rel of dirs) walkJava(path.join(src, rel), files);
for (const rel of extraFiles) files.push(path.join(src, rel));

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, "utf8");
  let after = transformFile(before);
  after = stripU01PendienteSkeleton(after, file);
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    changed++;
  }
}

console.log(`Archivos modificados: ${changed}`);
