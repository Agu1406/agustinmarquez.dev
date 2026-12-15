/**
 * Auditoría mecánica de los .java bajo material/java/src/.../teoria/
 * Patrones de corrupción + package vs ruta + .class + static class en POO.
 *
 * Uso (desde material/java/):
 *   node scripts/audit-teoria.mjs
 *   node scripts/audit-teoria.mjs --prefix ev1/ut1
 *   node scripts/audit-teoria.mjs --write-report
 *
 * Opcional: si JAVA_HOME o javac están en PATH, intenta compilar por carpeta U0N_*
 * o por directorio teoria (paquetes planos).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JAVA_ROOT = path.resolve(__dirname, "../src");
const DOCS = path.resolve(__dirname, "../docs");
const REPORT = path.join(DOCS, "auditoria-teoria.md");

const args = process.argv.slice(2);
const writeReport = args.includes("--write-report");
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

function findJavac() {
  const fromEnv = process.env.JAVA_HOME
    ? path.join(process.env.JAVA_HOME, "bin", process.platform === "win32" ? "javac.exe" : "javac")
    : null;
  if (fromEnv && fs.existsSync(fromEnv)) return fromEnv;
  const which = spawnSync(process.platform === "win32" ? "where" : "which", ["javac"], {
    encoding: "utf8",
  });
  if (which.status === 0) {
    const line = which.stdout.split(/\r?\n/).find(Boolean);
    if (line && fs.existsSync(line.trim())) return line.trim();
  }
  return null;
}

const javac = findJavac();

/** @type {{ ruta: string, oleada: string, estado: string, nota: string }[]} */
const findings = [];

function oleadaFor(rel) {
  if (rel.startsWith("ev1/ut1_")) return "O1";
  if (rel.startsWith("ev1/ut2_")) return "O2";
  if (rel.startsWith("ev1/ut3_")) return "O3";
  if (rel.startsWith("ev2/ut4_")) return "O4";
  if (rel.startsWith("ev2/ut5_")) return "O5";
  if (rel.startsWith("ev3/ut6_")) return "O6";
  if (rel.startsWith("ev3/ut7_") || rel.startsWith("ev3/ut8_") || rel.startsWith("ev3/ut9_"))
    return "O7";
  return "?";
}

function checkFile(abs) {
  const rel = relFromSrc(abs);
  if (prefix && !rel.startsWith(prefix)) return;
  const txt = fs.readFileSync(abs, "utf8");
  const notes = [];

  if (/^<<<<<<<|^=======|^>>>>>>>/m.test(txt)) notes.push("conflicto-git");

  // asignación array literal sin new: destino = { 1, 2 };
  if (/(?:^|[^\w.])([A-Za-z_]\w*)\s*=\s*\{[^;]*\}\s*;/m.test(txt)) {
    // permitir en declaración: int[] x = {1};
    const lines = txt.split(/\r?\n/);
    for (const line of lines) {
      const t = line.trim();
      if (!t || t.startsWith("*") || t.startsWith("//")) continue;
      if (/^(?:final\s+)?(?:[\w.]+(?:\s*<[^>]+>)?\s+)+[\w\[\]]+\s*=\s*\{/.test(t)) continue;
      if (/^[A-Za-z_]\w*\s*=\s*\{/.test(t)) notes.push("array-assign-sin-new");
    }
  }

  // foo = expr, bareName;  (coma de declaración mal pegada en asignación)
  if (/=\s*[^;]+,\s*[A-Za-z_]\w*\s*;/.test(txt)) {
    const lines = txt.split(/\r?\n/);
    for (const line of lines) {
      const t = line.trim();
      if (/^(?:final\s+)?[\w.\[\]<>,\s]+\s+\w+.*=.*,/.test(t)) continue; // decl multi
      if (/^\w+\s*=\s*.+,\s*\w+\s*;/.test(t)) notes.push("coma-tras-assign");
    }
  }

  const pkg = txt.match(/^\s*package\s+([\w.]+)\s*;/m)?.[1];
  if (!pkg) notes.push("sin-package");
  else {
    const dirRel = path.dirname(rel).split("/").join(".");
    if (pkg !== dirRel) notes.push(`package≠ruta (${pkg})`);
  }

  // static class modelo en teoría (sospechoso en carpetas multi-archivo)
  if (/static\s+class\s+\w+/.test(txt) && /\/teoria\//.test(rel.replace(/\\/g, "/"))) {
    notes.push("static-class");
  }

  // i/j/k como contadores típicos (estilo)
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
        n === "class-en-teoria",
    );
    findings.push({
      ruta: rel,
      oleada: oleadaFor(rel),
      estado: hard ? "FAIL" : "WARN",
      nota: notes.join("; "),
    });
  } else {
    findings.push({ ruta: rel, oleada: oleadaFor(rel), estado: "OK", nota: "" });
  }
}

function checkClassFiles() {
  const classes = listFiles(JAVA_ROOT, (p, name) => name.endsWith(".class") && p.includes(`${path.sep}teoria${path.sep}`));
  for (const abs of classes) {
    const rel = relFromSrc(abs);
    if (prefix && !rel.startsWith(prefix)) continue;
    findings.push({
      ruta: rel,
      oleada: oleadaFor(rel),
      estado: "FAIL",
      nota: "class-en-teoria",
    });
  }
}

const javaFiles = listFiles(
  JAVA_ROOT,
  (p, name) => name.endsWith(".java") && p.includes(`${path.sep}teoria${path.sep}`),
);

for (const f of javaFiles) checkFile(f);
checkClassFiles();

// Compilación opcional: agrupar por directorio immediate parent of .java
const compileFails = [];
if (javac) {
  const byDir = new Map();
  for (const f of javaFiles) {
    const rel = relFromSrc(f);
    if (prefix && !rel.startsWith(prefix)) continue;
    const dir = path.dirname(f);
    if (!byDir.has(dir)) byDir.set(dir, []);
    byDir.get(dir).push(f);
  }
  const tmpRoot = path.join(__dirname, "../.tmp-audit-teoria");
  fs.mkdirSync(tmpRoot, { recursive: true });
  for (const [dir, files] of byDir) {
    const out = path.join(tmpRoot, Buffer.from(dir).toString("hex").slice(0, 24));
    fs.mkdirSync(out, { recursive: true });
    const r = spawnSync(javac, ["-encoding", "UTF-8", "-d", out, ...files], {
      encoding: "utf8",
    });
    if (r.status !== 0) {
      const relDir = relFromSrc(dir);
      compileFails.push(relDir);
      findings.push({
        ruta: relDir + "/",
        oleada: oleadaFor(relDir + "/Main.java"),
        estado: "FAIL",
        nota: `javac: ${(r.stderr || r.stdout || "").split(/\r?\n/).slice(0, 4).join(" | ")}`,
      });
    }
  }
} else {
  console.log("(sin javac: solo patrones; define JAVA_HOME para compilar)\n");
}

const sorted = findings.sort((a, b) => a.ruta.localeCompare(b.ruta));
const fails = sorted.filter((f) => f.estado === "FAIL");
const warns = sorted.filter((f) => f.estado === "WARN");
const oks = sorted.filter((f) => f.estado === "OK");

console.log(`Teoria: ${javaFiles.length} .java | OK ${oks.length} | WARN ${warns.length} | FAIL ${fails.length}`);
if (!javac) console.log("javac: no");
else console.log(`javac: sí | carpetas con error compile: ${compileFails.length}`);

for (const f of [...fails, ...warns]) {
  console.log(`${f.estado}\t${f.oleada}\t${f.ruta}\t${f.nota}`);
}

if (writeReport) {
  fs.mkdirSync(DOCS, { recursive: true });
  const lines = [
    "# Auditoría teoría Java",
    "",
    `Generado por \`scripts/audit-teoria.mjs\`. javac: ${javac ? "sí" : "no"}.`,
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
