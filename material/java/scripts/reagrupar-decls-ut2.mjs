/**
 * Reagrupa declaraciones locales: una linea por tipo, solo nombres; inits en lineas siguientes.
 * Alcance: ev1 ut2+, ut3, ev2, ev3 (no ut1_fundamentosjava).
 * Uso: node scripts/reagrupar-decls-ut2.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const SKIP = /ut1_fundamentosjava/;

const declLine =
  /^(\s+)(?:(final)\s+)?([\w.<>\[\],?\s]+?)\s+([a-zA-Z_][\w]*(?:\s*,\s*[a-zA-Z_][\w]*)*)\s*=\s*(.+);\s*$/;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "practicas") continue;
      walk(full, out);
    } else if (e.name.endsWith(".java")) out.push(full);
  }
  return out;
}

function shouldProcess(file) {
  const norm = file.replace(/\\/g, "/");
  if (SKIP.test(norm)) return false;
  return /\/src\/(ev1\/(ut2_|ut3_)|ev2|ev3)\//.test(norm);
}

function processMethodBlock(lines, start) {
  const decls = [];
  let indice = start;
  let indent = "";

  while (indice < lines.length) {
    const line = lines[indice];
    if (/^\s*\/\//.test(line) || /^\s*\/\*/.test(line) || /^\s*\*/.test(line)) {
      indice++;
      continue;
    }
    const m = line.match(declLine);
    if (!m) break;
    if (!indent) indent = m[1];
    if (m[1] !== indent) break;
    const names = m[4].split(",").map((n) => n.trim());
    decls.push({ finalKw: m[2] || "", type: m[3].trim(), names, init: m[5].trim() });
    indice++;
  }
  if (decls.length <= 1 && decls.length === 1 && decls[0].names.length === 1) return start;

  const byType = new Map();
  const assignments = [];
  for (const d of decls) {
    const key = `${d.finalKw}|${d.type}`;
    if (!byType.has(key)) byType.set(key, { finalKw: d.finalKw, type: d.type, names: [] });
    for (const name of d.names) {
      byType.get(key).names.push(name);
      assignments.push(`${indent}${name} = ${d.init};`);
    }
  }
  const newDecls = [];
  for (const { finalKw, type, names } of byType.values()) {
    const fk = finalKw ? `${finalKw} ` : "";
    newDecls.push(`${indent}${fk}${type} ${names.join(", ")};`);
  }
  return { end: indice, replacement: [...newDecls, ...assignments] };
}

function transform(content) {
  const lines = content.split("\n");
  let changed = false;
  const out = [];
  for (let indice = 0; indice < lines.length; indice++) {
    const line = lines[indice];
    if (/^\s+(public|private|protected).*\{\s*$/.test(line) || /^\s+static\s+.*\{\s*$/.test(line)) {
      out.push(line);
      const next = lines[indice + 1];
      if (next && declLine.test(next)) {
        const block = processMethodBlock(lines, indice + 1);
        if (typeof block === "object") {
          out.push(...block.replacement);
          indice = block.end - 1;
          changed = true;
          continue;
        }
      }
      continue;
    }
    out.push(line);
  }
  return changed ? out.join("\n") : content;
}

let count = 0;
const files = walk(src).filter(shouldProcess);
for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  const after = transform(before);
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    count++;
  }
}
console.log("reagrupar-decls: archivos modificados", count, "de", files.length);