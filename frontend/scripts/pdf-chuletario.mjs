#!/usr/bin/env node
/**
 * Genera un chuletario PDF (plantilla agustinmarquez.dev).
 *
 * Uso:
 *   node scripts/pdf-chuletario.mjs ev2
 *
 * La fuente es material/java/chuletarios/java-<ev>.html (fragmento de secciones).
 * El PDF queda en esa carpeta y se copia a frontend/public/clases/java/.
 * El código se colorea con Shiki (tema dark-plus, como CodigoVista / Monaco).
 *
 * Si falta el navegador:
 *   npx playwright install chromium
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { createHighlighter } from "shiki";
import {
  SITE_DOMAIN,
  HOME_URL,
  fillTemplate,
  loadSharedCss,
  headerHtml,
  footerTemplateHtml,
  emptyHeaderTemplate,
  PDF_MARGINS_CHULETARIO,
} from "./pdf-shared.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_PATH = path.join(__dirname, "pdf-chuletario-template.html");
const CHULETARIOS = path.join(
  __dirname,
  "..",
  "..",
  "material",
  "java",
  "chuletarios",
);
const PREVIEW_DIR = path.join(__dirname, "..", "out", "pdf-chuletarios");
const PUBLIC_JAVA = path.join(__dirname, "..", "public", "clases", "java");

const FICHAS = {
  ev2: {
    fuente: "java-ev2.html",
    pdf: "madrid-agustinmarquezdev-java-ev2-chuletario.pdf",
    heading: "Java · 2.ª evaluación",
    subtitle: "2.ª evaluación · DAW / DAM",
    lead: "Chuletario A4 (2 páginas). Consola, control, String, arrays, ArrayList, POO, herencia, abstract, excepciones.",
  },
};

function decodeHtml(text) {
  return text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

/** Colorea cada <pre class="code"><code>…</code></pre> con Shiki dark-plus. */
async function highlightBody(bodyHtml) {
  const highlighter = await createHighlighter({
    themes: ["dark-plus"],
    langs: ["java"],
  });

  return bodyHtml.replace(
    /<pre class="code"><code>([\s\S]*?)<\/code><\/pre>/g,
    (_match, encoded) => {
      const source = decodeHtml(encoded);
      const highlighted = highlighter.codeToHtml(source, {
        lang: "java",
        theme: "dark-plus",
      });
      // Shiki emite class="shiki dark-plus"; añadimos "code" sin duplicar el atributo.
      return highlighted.replace(
        /class="([^"]*)"/,
        (_m, clases) => `class="code ${clases}"`,
      );
    },
  );
}

function contarPaginasPdf(pdfPath) {
  const raw = fs.readFileSync(pdfPath, "latin1");
  const matches = raw.match(/\/Type\s*\/Page(?!s)/g);
  return matches ? matches.length : 0;
}

function uso() {
  console.log(`Uso: node scripts/pdf-chuletario.mjs <ev2>

Salida: material/java/chuletarios/madrid-agustinmarquezdev-java-<ev>-chuletario.pdf

Requisitos: playwright + chromium; dependencia shiki en frontend/.
`);
}

async function main() {
  const id = (process.argv[2] ?? "").toLowerCase();
  if (!id || id === "--help" || id === "-h") {
    uso();
    process.exit(id ? 0 : 1);
  }

  const ficha = FICHAS[id];
  if (!ficha) {
    console.error(
      `No hay ficha para «${id}». Disponibles: ${Object.keys(FICHAS).join(", ")}`,
    );
    uso();
    process.exit(1);
  }

  const fuentePath = path.join(CHULETARIOS, ficha.fuente);
  if (!fs.existsSync(fuentePath)) {
    console.error(`Falta la fuente: ${fuentePath}`);
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");
  const bodyRaw = fs.readFileSync(fuentePath, "utf8").trim();
  const body = await highlightBody(bodyRaw);
  const html = fillTemplate(template, {
    TITLE: `${ficha.heading} | ${SITE_DOMAIN}`,
    SHARED_CSS: loadSharedCss(),
    HEADER: headerHtml({
      homeUrl: HOME_URL,
      domain: SITE_DOMAIN,
      subtitle: ficha.subtitle,
    }),
    HEADING: ficha.heading,
    LEAD: ficha.lead,
    BODY: body,
  });

  fs.mkdirSync(CHULETARIOS, { recursive: true });
  fs.mkdirSync(PREVIEW_DIR, { recursive: true });
  const previewPath = path.join(
    PREVIEW_DIR,
    ficha.pdf.replace(/\.pdf$/i, ".html"),
  );
  fs.writeFileSync(previewPath, html, "utf8");

  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    console.error(
      "Playwright no está instalado. En frontend/: npm install -D playwright",
    );
    console.log(`HTML de revisión: ${previewPath}`);
    process.exit(1);
  }

  const pdfPath = path.join(CHULETARIOS, ficha.pdf);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(previewPath).href, {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: emptyHeaderTemplate(),
      footerTemplate: footerTemplateHtml(),
      margin: PDF_MARGINS_CHULETARIO,
    });
    fs.mkdirSync(PUBLIC_JAVA, { recursive: true });
    const publicPath = path.join(PUBLIC_JAVA, ficha.pdf);
    fs.copyFileSync(pdfPath, publicPath);

    const paginas = contarPaginasPdf(pdfPath);
    console.log(`PDF: ${pdfPath}`);
    console.log(`Público: ${publicPath}`);
    console.log(`HTML (revisión): ${previewPath}`);
    console.log(`Páginas: ${paginas}`);
    if (paginas > 2) {
      console.error(
        `AVISO: el chuletario tiene ${paginas} páginas (objetivo ≤ 2). Recorta snippets.`,
      );
      process.exitCode = 2;
    }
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
