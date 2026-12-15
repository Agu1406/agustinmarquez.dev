/**
 * One-shot O12: fix array-assign-sin-new and coma-tras-assign in ejercicios FAIL list.
 * Uso: node scripts/fix-ejercicios-array-assign.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JAVA_ROOT = path.resolve(__dirname, "../src");

const audit = spawnSync(process.execPath, [path.join(__dirname, "audit-ejercicios.mjs"), "--fail-only"], {
  encoding: "utf8",
  cwd: path.resolve(__dirname, ".."),
});

const fails = audit.stdout
  .split(/\r?\n/)
  .filter((l) => l.startsWith("FAIL\t") && l.includes(".java"));

function inferNewPrefix(txt, varName, braceRest) {
  const re1 = new RegExp(
    `(?:^|\\n)\\s*(?:final\\s+)?([\\w.]+(?:\\s*<[^>]+>)?)\\s*((?:\\[\\])+)\\s*${varName}\\s*;`,
    "m",
  );
  const re2 = new RegExp(
    `(?:^|\\n)\\s*(?:final\\s+)?([\\w.]+(?:\\s*<[^>]+>)?)\\s+${varName}\\s*((?:\\[\\])+)\\s*;`,
    "m",
  );
  for (const re of [re1, re2]) {
    const m = txt.match(re);
    if (m) {
      const base = m[1].replace(/\s+/g, "");
      const dims = (m[2] || "").replace(/\s+/g, "");
      return `new ${base}${dims} {`;
    }
  }
  const looks2d = /^\s*\{/.test(braceRest.trim());
  return looks2d ? "new int[][] {" : "new int[] {";
}

function fixFile(abs, nota) {
  let txt = fs.readFileSync(abs, "utf8");
  const orig = txt;
  let lines = txt.split(/\r?\n/);

  if (nota.includes("array-assign-sin-new")) {
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t || t.startsWith("*") || t.startsWith("//")) continue;
      if (/^(?:final\s+)?(?:[\w.]+(?:\s*<[^>]+>)?\s+)+[\w\[\]]+\s*=\s*\{/.test(t)) continue;
      if (/\bnew\s+/.test(lines[i])) continue;
      const m = lines[i].match(/^(\s*)([A-Za-z_]\w*)\s*=\s*(\{.*)$/);
      if (!m) continue;
      const [, indent, name, rest] = m;
      const prefix = inferNewPrefix(txt, name, rest.slice(1));
      lines[i] = `${indent}${name} = ${prefix}${rest.slice(1)}`;
    }
    txt = lines.join("\n");
    lines = txt.split(/\r?\n/);
  }

  if (nota.includes("coma-tras-assign")) {
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (/^(?:final\s+)?[\w.\[\]<>,\s]+\s+\w+.*=.*,/.test(t)) continue;
      const m = lines[i].match(/^(\s*)([A-Za-z_]\w*)\s*=\s*(.+),\s*([A-Za-z_]\w*)\s*;\s*$/);
      if (!m) continue;
      const [, ind, left, expr, bare] = m;
      // Prefer declaring bare as same family: look for Type left elsewhere unused —
      // use null placeholder; callers that need int[] should already declare bare.
      lines[i] = `${ind}${left} = ${expr.trim()};\n${ind}${bare} = null;`;
    }
    txt = lines.join("\n");
  }

  if (txt !== orig) {
    fs.writeFileSync(abs, txt, "utf8");
    return true;
  }
  return false;
}

let n = 0;
for (const line of fails) {
  const parts = line.split("\t");
  const rel = parts[2];
  const nota = parts[3] || "";
  if (!rel) continue;
  const abs = path.join(JAVA_ROOT, rel);
  if (!fs.existsSync(abs)) {
    console.warn("missing", rel);
    continue;
  }
  if (fixFile(abs, nota)) {
    console.log("fixed", rel);
    n++;
  }
}
console.log(`Done: ${n} files`);
