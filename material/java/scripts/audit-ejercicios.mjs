/**
 * Auditoría mecánica de los .java bajo material/java/src/.../ejercicios/
 * Corrupción FAIL + WARN static-class (informativo; no se extrae en O12).
 *
 * Uso (desde material/java/):
 *   node scripts/audit-ejercicios.mjs
 *   node scripts/audit-ejercicios.mjs --prefix ev2/ut4
 *   node scripts/audit-ejercicios.mjs --write-report
 *   node scripts/audit-ejercicios.mjs --fail-only
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JAVA_ROOT = path.resolve(__dirname, "../src");
const DOCS = path.resolve(__dirname, "../docs");
const REPORT = path.join(DOCS, "auditoria-ejercicios.md");

const args = process.argv.slice(2);
const writeReport = args.includes("--write-report");
const failOnly = args.includes("--fail-only");
const prefixIdx = args.indexOf("--prefix");
const prefix = prefixIdx >= 0 ? args[prefixIdx + 1]?.replace(/\\/g, "/") : "";

function listFiles(dir, pred) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(p, pred));
    else if (pred(p, e.name)) out.push(p);
  }
  return out;
}

function relFromSrc(abs) {
  return path.relative(JAVA_ROOT, abs).split(path.sep).join("/");
}

/** @type {{ ruta: string, oleada: string, estado: string, nota: string }[]} */
const findings = [];

function oleadaFor(rel) {
  if (rel.startsWith("ev1/ut1_")) return "E1";
  if (rel.startsWith("ev1/ut2_")) return "E2";
  if (rel.startsWith("ev1/ut3_")) return "E3";
  if (rel.startsWith("ev2/ut4_")) return "E4";
  if (rel.startsWith("ev2/ut5_")) return "E5";
  if (rel.startsWith("ev3/ut6_")) return "E6";
  if (rel.startsWith("ev3/ut7_") || rel.startsWith("ev3/ut8_") || rel.startsWith("ev3/ut9_"))
    return "E7";
  return "?";
}

function checkFile(abs) {
  const rel = relFromSrc(abs);
  if (prefix && !rel.startsWith(prefix)) return;
  const txt = fs.readFileSync(abs, "utf8");
  const notes = [];

  if (/^<<<<<<<|^=======|^>>>>>>>/m.test(txt)) notes.push("conflicto-git");

  if (/(?:^|[^\w.])([A-Za-z_]\w*)\s*=\s*\{[^;]*\}\s*;/m.test(txt)) {
    const lines = txt.split(/\r?\n/);
    for (const line of lines) {
      const t = line.trim();
      if (!t || t.startsWith("*") || t.startsWith("//")) continue;
      if (/^(?:final\s+)?(?:[\w.]+(?:\s*<[^>]+>)?\s+)+[\w\[\]]+\s*=\s*\{/.test(t)) continue;
      if (/^[A-Za-z_]\w*\s*=\s*\{/.test(t)) notes.push("array-assign-sin-new");
    }
  }

  if (/=\s*[^;]+,\s*[A-Za-z_]\w*\s*;/.test(txt)) {
    const lines = txt.split(/\r?\n/);
    for (const line of lines) {
      const t = line.trim();
      if (/^(?:final\s+)?[\w.\[\]<>,\s]+\s+\w+.*=.*,/.test(t)) continue;
      if (/^\w+\s*=\s*.+,\s*\w+\s*;/.test(t)) notes.push("coma-tras-assign");
    }
  }

  const pkg = txt.match(/^\s*package\s+([\w.]+)\s*;/m)?.[1];
  // u01entornojvmjdk pendientes pueden ser solo JavaDoc; si hay class, debe haber package
  const hasClass = /\b(class|interface|enum)\s+\w+/.test(txt);
  if (!pkg && hasClass) notes.push("sin-package");
  else if (pkg) {
    const dirRel = path.dirname(rel).split("/").join(".");
    if (pkg !== dirRel) notes.push(`package≠ruta (${pkg})`);
  }

  // WARN informativo en ejercicios (O12 no extrae)
  if (/static\s+class\s+\w+/.test(txt)) notes.push("static-class");

  if (/\bfor\s*\(\s*int\s+[ijk]\s*=/.test(txt) || /\bfor\s*\(\s*[ijk]\s*=/.test(txt)) {
    notes.push("contador-ijk");
  }

  if (/¡INICIO DEL PROGRAMA!|¡FIN DEL PROGRAMA!/.test(txt)) notes.push("banner");

  if (notes.length) {
    const hard = notes.some(
      (n) =>
        n === "conflicto-git" ||
        n === "array-assign-sin-new" ||
        n === "coma-tras-assign" ||
        n === "sin-package" ||
        n.startsWith("package≠ruta") ||
        n === "class-en-ejercicios",
    );
    findings.push({
      ruta: rel,
      oleada: oleadaFor(rel),
      estado: hard ? "FAIL" : "WARN",
      nota: [...new Set(notes)].join("; "),
    });
  } else {
    findings.push({ ruta: rel, oleada: oleadaFor(rel), estado: "OK", nota: "" });
  }
}

function checkClassFiles() {
  const classes = listFiles(
    JAVA_ROOT,
    (p, name) => name.endsWith(".class") && p.includes(`${path.sep}ejercicios${path.sep}`),
  );
  for (const abs of classes) {
    const rel = relFromSrc(abs);
    if (prefix && !rel.startsWith(prefix)) continue;
    findings.push({
      ruta: rel,
      oleada: oleadaFor(rel),
      estado: "FAIL",
      nota: "class-en-ejercicios",
    });
  }
}

const javaFiles = listFiles(
  JAVA_ROOT,
  (p, name) => name.endsWith(".java") && p.includes(`${path.sep}ejercicios${path.sep}`),
);

for (const f of javaFiles) checkFile(f);
checkClassFiles();

const sorted = findings.sort((a, b) => a.ruta.localeCompare(b.ruta));
const fails = sorted.filter((f) => f.estado === "FAIL");
const warns = sorted.filter((f) => f.estado === "WARN");
const oks = sorted.filter((f) => f.estado === "OK");

console.log(
  `Ejercicios: ${javaFiles.length} .java | OK ${oks.length} | WARN ${warns.length} | FAIL ${fails.length}`,
);

const toPrint = failOnly ? fails : [...fails, ...warns];
for (const f of toPrint) {
  console.log(`${f.estado}\t${f.oleada}\t${f.ruta}\t${f.nota}`);
}

if (writeReport) {
  fs.mkdirSync(DOCS, { recursive: true });
  const lines = [
    "# Auditoría ejercicios Java",
    "",
    "Generado por `scripts/audit-ejercicios.mjs` (O12).",
    "",
    "**Criterio O12:** FAIL = corrupción. WARN `static-class` = informativo (no extraer; un `.java` por ejercicio).",
    "",
    "| ruta | oleada | OK/FAIL | nota |",
    "|------|--------|---------|------|",
  ];
  for (const f of sorted.filter((x) => x.estado !== "OK")) {
    lines.push(`| \`${f.ruta}\` | ${f.oleada} | ${f.estado} | ${f.nota.replace(/\|/g, "/")} |`);
  }
  lines.push("");
  lines.push(`Totales: OK ${oks.length}, WARN ${warns.length}, FAIL ${fails.length}.`);
  fs.writeFileSync(REPORT, lines.join("\n") + "\n", "utf8");
  console.log(`\nInforme: ${REPORT}`);
}
