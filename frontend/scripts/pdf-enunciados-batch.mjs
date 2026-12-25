#!/usr/bin/env node
/**
 * Regenera todos los PDF de enunciado (Python + Java) bajo material/{lang}/src/evN/EXN.
 *
 * Uso:
 *   node scripts/pdf-enunciados-batch.mjs
 *   node scripts/pdf-enunciados-batch.mjs --lang python
 *   node scripts/pdf-enunciados-batch.mjs --lang java
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generarEnunciadoPdf } from "./pdf-enunciado.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(__dirname, "..", "..");

const LANGS = {
  python: {
    root: path.join(REPO, "material", "python", "src"),
    tag: "python",
  },
  java: {
    root: path.join(REPO, "material", "java", "src"),
    tag: "java",
  },
};

function slugify(raw) {
  return String(raw)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function tituloDesdeMarkdown(md) {
  const linea = md.split(/\r?\n/).find((l) => l.startsWith("# "));
  return linea ? linea.replace(/^#\s+/, "").trim() : null;
}

function slugDesdeTitulo(titulo) {
  if (!titulo) return "enunciado";
  return slugify(
    titulo
      .replace(/^E\d+\s*[—–-]\s*/i, "")
      .replace(/\([^)]*\)/g, "")
      .trim(),
  ).slice(0, 48);
}

function listarPacks(langKey) {
  const conf = LANGS[langKey];
  if (!conf || !fs.existsSync(conf.root)) return [];

  const out = [];
  for (const ev of ["ev1", "ev2", "ev3"]) {
    const exName = ev === "ev1" ? "EX1" : ev === "ev2" ? "EX2" : "EX3";
    const base = path.join(conf.root, ev, exName);
    if (!fs.existsSync(base)) continue;

    const carpetas = fs
      .readdirSync(base, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^E\d+/i.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

    for (const carpeta of carpetas) {
      const abs = path.join(base, carpeta);
      const mdPath = path.join(abs, "enunciado.md");
      if (!fs.existsSync(mdPath)) continue;

      const match = carpeta.match(/^(E)(\d+)/i);
      const eNum = match ? match[2].padStart(2, "0") : "00";
      const exNum = exName.replace(/\D/g, "");
      const md = fs.readFileSync(mdPath, "utf8").replace(/^\uFEFF/, "");
      const titulo = tituloDesdeMarkdown(md);
      const pdfRe = new RegExp(
        `^madrid-agustinmarquezdev-${conf.tag}-ex\\d-e\\d{2}-[a-z0-9-]+\\.pdf$`,
        "i",
      );
      const existente = fs
        .readdirSync(abs)
        .find((nombre) => pdfRe.test(nombre));
      const tema =
        slugify(carpeta.replace(/^E\d+_/i, "")) ||
        slugDesdeTitulo(titulo) ||
        "enunciado";
      const pdfName =
        existente ??
        `madrid-agustinmarquezdev-${conf.tag}-ex${exNum}-e${eNum}-${tema}.pdf`;

      out.push({
        lang: conf.tag,
        mdPath,
        pdfPath: path.join(abs, pdfName),
        title: titulo,
      });
    }
  }
  return out;
}

function parseArgs(argv) {
  let lang = null;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--lang") lang = (argv[++i] ?? "").toLowerCase();
    if (argv[i] === "--help" || argv[i] === "-h") return { help: true };
  }
  return { lang, help: false };
}

async function main() {
  const { lang, help } = parseArgs(process.argv.slice(2));
  if (help) {
    console.log(`Uso: node scripts/pdf-enunciados-batch.mjs [--lang python|java]`);
    process.exit(0);
  }

  const keys = lang ? [lang] : Object.keys(LANGS);
  if (lang && !LANGS[lang]) {
    console.error(`Idioma no válido: ${lang}. Usa python o java.`);
    process.exit(1);
  }

  const packs = keys.flatMap((k) => listarPacks(k));
  console.log(`Packs a generar: ${packs.length}`);

  let ok = 0;
  let fail = 0;
  for (const pack of packs) {
    try {
      const { pdfPath } = await generarEnunciadoPdf({
        mdPath: pack.mdPath,
        pdfPath: pack.pdfPath,
        title: pack.title,
      });
      console.log(`OK  ${pack.lang}: ${path.basename(pdfPath)}`);
      ok += 1;
    } catch (err) {
      console.error(`FAIL ${pack.mdPath}`);
      console.error(`  ${err.message || err}`);
      fail += 1;
    }
  }

  console.log(`Listo: ${ok} ok, ${fail} fallos.`);
  if (fail > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
