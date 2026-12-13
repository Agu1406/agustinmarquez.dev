#!/usr/bin/env node
/**
 * Genera un PDF de enunciado de práctica/ejercicio (plantilla agustinmarquez.dev).
 *
 * Uso:
 *   node scripts/pdf-enunciado.mjs <tema-slug> [--title "Título"] [--out dir]
 *
 * Si falta Playwright o los navegadores:
 *   npx playwright install chromium
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const TEMPLATE_PATH = path.join(__dirname, "pdf-enunciado-template.html");

const SITE_DOMAIN = "agustinmarquez.dev";
const SITE_NAME = "Agustín Márquez";

function parseArgs(argv) {
  const positional = [];
  let title = null;
  let outDir = path.join(ROOT, "out", "pdf-enunciados");
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--title") {
      title = argv[++i] ?? null;
    } else if (arg === "--out") {
      outDir = path.resolve(argv[++i] ?? outDir);
    } else if (arg === "--help" || arg === "-h") {
      positional.push("--help");
    } else if (!arg.startsWith("-")) {
      positional.push(arg);
    }
  }
  return { temaSlug: positional[0], title, outDir };
}

function fillTemplate(html, vars) {
  let out = html;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{{${key}}}`, value);
  }
  return out;
}

function slugSeguro(slug) {
  return slug.replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "tema";
}

async function main() {
  const { temaSlug, title, outDir } = parseArgs(process.argv.slice(2));

  if (!temaSlug || temaSlug === "--help") {
    console.log(`Uso: node scripts/pdf-enunciado.mjs <tema-slug> [--title "Título"] [--out dir]

Salida por defecto: frontend/out/pdf-enunciados/madrid-agustinmarquezdev-<tema>.pdf

Requisitos: devDependency playwright + navegador:
  npx playwright install chromium
`);
    process.exit(temaSlug ? 0 : 1);
  }

  const safe = slugSeguro(temaSlug);
  const fileName = `madrid-agustinmarquezdev-${safe}.pdf`;
  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

  const heading = title ?? `Enunciado — ${temaSlug}`;
  const html = fillTemplate(template, {
    TITLE: `${heading} | ${SITE_DOMAIN}`,
    DOMAIN: SITE_DOMAIN,
    SUBTITLE: "Material de aula · Madrid / online",
    HEADING: heading,
    LEAD:
      "Enunciado pedagógico. No es convocatoria oficial. Resuelve en tu IDE con la plantilla del material.",
    BODY:
      "Sustituye este bloque por el texto del enunciado (o enlaza este script a la fuente en material/).\n\nCriterios de entrega, restricciones y ejemplo de E/S van aquí.",
    FOOTER: `${SITE_NAME} · ${SITE_DOMAIN} · ${new Date().toISOString().slice(0, 10)}`,
  });

  fs.mkdirSync(outDir, { recursive: true });
  const htmlPath = path.join(outDir, `${fileName.replace(/\.pdf$/i, "")}.html`);
  fs.writeFileSync(htmlPath, html, "utf8");

  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    console.error(
      "Playwright no está instalado. En frontend/: npm install -D playwright",
    );
    console.log(`Plantilla HTML escrita en: ${htmlPath}`);
    console.log(
      "Tras instalar: npx playwright install chromium && node scripts/pdf-enunciado.mjs",
      temaSlug,
    );
    process.exit(1);
  }

  const pdfPath = path.join(outDir, fileName);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${htmlPath.replace(/\\/g, "/")}`, {
      waitUntil: "load",
    });
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: { top: "12mm", bottom: "14mm", left: "12mm", right: "12mm" },
    });
    console.log(`PDF: ${pdfPath}`);
    console.log(`HTML (revisión): ${htmlPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  if (String(err).includes("Executable doesn't exist")) {
    console.error(
      "\nEjecuta: npx playwright install chromium\nLuego repite el script.",
    );
  }
  process.exit(1);
});