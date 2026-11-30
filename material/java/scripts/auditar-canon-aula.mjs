/**
 * Auditoría canon aula EV1–EV3: conteos, pares, Intro, HTML, estilo.
 * Uso: node scripts/auditar-canon-aula.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const evs = ["ev1", "ev2", "ev3"];

function listJava(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listJava(p));
    else if (e.name.endsWith(".java")) out.push(p);
  }
  return out;
}

function count(dir, filter) {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter(filter).length;
}

function bases(dir, suf) {
  if (!fs.existsSync(dir)) return new Set();
  return new Set(
    fs
      .readdirSync(dir)
      .filter((n) => n.endsWith(suf + ".java"))
      .map((n) => n.replace(suf + ".java", "")),
  );
}

const rows = [];
const issues = [];

function walkSubs(evDir, rel = "") {
  if (!fs.existsSync(evDir)) return;
  for (const e of fs.readdirSync(evDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(evDir, e.name);
    const nextRel = rel ? `${rel}/${e.name}` : e.name;
    const hasTeoria = fs.existsSync(path.join(full, "teoria"));
    const hasEj = fs.existsSync(path.join(full, "ejercicios"));
    if (hasTeoria || hasEj) {
      const tDir = path.join(full, "teoria");
      const pDir = path.join(full, "ejercicios/pendientes");
      const rDir = path.join(full, "ejercicios/resueltos");
      const t = count(tDir, (n) => n.endsWith(".java"));
      const pPend = count(pDir, (n) => n.endsWith("_Pendiente.java"));
      const pSin = count(pDir, (n) => n.includes("SIN_RESOLVER") || n.endsWith("_SIN_RESOLVER.java"));
      const rRes = count(rDir, (n) => n.endsWith("_Resuelto.java") || n.endsWith("_RESUELTO.java"));
      const pTotal = fs.existsSync(pDir)
        ? fs.readdirSync(pDir).filter((n) => n.endsWith(".java")).length
        : 0;
      const rTotal = fs.existsSync(rDir)
        ? fs.readdirSync(rDir).filter((n) => n.endsWith(".java")).length
        : 0;
      const bp = bases(pDir, "_Pendiente");
      const br = bases(rDir, "_Resuelto");
      const legacyP = bases(pDir, "_SIN_RESOLVER");
      const legacyR = bases(rDir, "_RESUELTO");
      let mismatch = 0;
      for (const b of bp) if (!br.has(b)) mismatch++;
      for (const b of br) if (!bp.has(b)) mismatch++;
      for (const b of legacyP) if (!legacyR.has(b)) mismatch++;
      for (const b of legacyR) if (!legacyP.has(b)) mismatch++;

      const intros = listJava(tDir).filter((f) => path.basename(f).includes("Intro")).length;
      const teorias = listJava(tDir);
      let stubs = 0;
      for (const f of teorias) {
        const txt = fs.readFileSync(f, "utf8");
        if (/private\s+\w+\s*\(\s*\)\s*\{\s*\}/.test(txt) && !/void\s+main\s*\(/.test(txt)) stubs++;
      }

      rows.push({
        path: nextRel,
        t,
        p: pTotal,
        r: rTotal,
        ePend: pPend,
        legacy: pSin,
        mismatch,
        intros,
        stubs,
      });

      if (pTotal < 10 && hasEj)
        issues.push(`<10 ejercicios: ${nextRel} P=${pTotal}`);
      if (mismatch) issues.push(`pares rotos: ${nextRel} (${mismatch})`);
      if (intros) issues.push(`Intro en teoria: ${nextRel} (${intros})`);
      if (stubs) issues.push(`stubs vacios: ${nextRel} (${stubs})`);
    }
    // nested (pf/)
    walkSubs(full, nextRel);
  }
}

for (const ev of evs) walkSubs(path.join(root, ev), ev);

console.log("path\tT\tP\tR\tE_Pend\tlegacy\tmismatch\tIntro\tstubs");
for (const row of rows) {
  console.log(
    `${row.path}\t${row.t}\t${row.p}\t${row.r}\t${row.ePend}\t${row.legacy}\t${row.mismatch}\t${row.intros}\t${row.stubs}`,
  );
}
console.log("\n--- ISSUES ---");
for (const i of issues) console.log(i);
console.log(`\nTotal subtemas: ${rows.length}; issues: ${issues.length}`);
