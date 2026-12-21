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
  let mdPath = null;
  let pdfPath = null;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--title") {
      title = argv[++i] ?? null;
    } else if (arg === "--out") {
      outDir = path.resolve(argv[++i] ?? outDir);
    } else if (arg === "--md") {
      mdPath = path.resolve(argv[++i] ?? "");
    } else if (arg === "--pdf") {
      pdfPath = path.resolve(argv[++i] ?? "");
    } else if (arg === "--help" || arg === "-h") {
      positional.push("--help");
    } else if (!arg.startsWith("-")) {
      positional.push(arg);
    }
  }
  return { temaSlug: positional[0], title, outDir, mdPath, pdfPath };
}

function escapeHtml(texto) {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function inlineHtml(texto) {
  return escapeHtml(texto)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function markdownAHtml(md) {
  const lineas = md.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  let lista = null;

  const cerrarLista = () => {
    if (!lista) return;
    html.push(lista === "ol" ? "</ol>" : "</ul>");
    lista = null;
  };

  while (i < lineas.length) {
    const linea = lineas[i];

    if (linea.startsWith("```")) {
      cerrarLista();
      const bloque = [];
      i += 1;
      while (i < lineas.length && !lineas[i].startsWith("```")) {
        bloque.push(lineas[i]);
        i += 1;
      }
      html.push(`<pre><code>${escapeHtml(bloque.join("\n"))}</code></pre>`);
      i += 1;
      continue;
    }

    if (/^\|/.test(linea) && i + 1 < lineas.length && /^\|?\s*-+/.test(lineas[i + 1])) {
      cerrarLista();
      const filas = [];
      while (i < lineas.length && /^\|/.test(lineas[i])) {
        filas.push(lineas[i]);
        i += 1;
      }
      const celdas = (fila) =>
        fila
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((celda) => celda.trim());
      html.push("<table>");
      filas.forEach((fila, indice) => {
        if (indice === 1) return;
        const tag = indice === 0 ? "th" : "td";
        html.push(
          "<tr>" +
            celdas(fila)
              .map((celda) => `<${tag}>${inlineHtml(celda)}</${tag}>`)
              .join("") +
            "</tr>",
        );
      });
      html.push("</table>");
      continue;
    }

    const titulo = linea.match(/^(#{1,3})\s+(.*)$/);
    if (titulo) {
      cerrarLista();
      const nivel = titulo[1].length;
      html.push(`<h${nivel}>${inlineHtml(titulo[2])}</h${nivel}>`);
      i += 1;
      continue;
    }

    if (/^-{3,}$/.test(linea.trim())) {
      cerrarLista();
      html.push("<hr />");
      i += 1;
      continue;
    }

    const item = linea.match(/^\s*[-*]\s+(.*)$/) || linea.match(/^\s*\d+\.\s+(.*)$/);
    if (item) {
      const tipo = /^\s*\d+\./.test(linea) ? "ol" : "ul";
      if (lista !== tipo) {
        cerrarLista();
        html.push(tipo === "ol" ? "<ol>" : "<ul>");
        lista = tipo;
      }
      html.push(`<li>${inlineHtml(item[1])}</li>`);
      i += 1;
      continue;
    }

    if (!linea.trim()) {
      cerrarLista();
      i += 1;
      continue;
    }

    cerrarLista();
    html.push(`<p>${inlineHtml(linea)}</p>`);
    i += 1;
  }

  cerrarLista();
  return html.join("\n");
}

function tituloDesdeMarkdown(md) {
  const linea = md.split(/\r?\n/).find((l) => l.startsWith("# "));
  return linea ? linea.replace(/^#\s+/, "").trim() : null;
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
  const { temaSlug, title, outDir, mdPath, pdfPath: pdfPedido } = parseArgs(
    process.argv.slice(2),
  );

  if ((!temaSlug && !mdPath) || temaSlug === "--help") {
    console.log(`Uso: node scripts/pdf-enunciado.mjs <tema-slug> [--title "Título"] [--out dir]
       node scripts/pdf-enunciado.mjs --md ruta/enunciado.md --pdf ruta/salida.pdf [--title "Título"]

Salida por defecto: frontend/out/pdf-enunciados/madrid-agustinmarquezdev-<tema>.pdf

Requisitos: devDependency playwright + navegador:
  npx playwright install chromium
`);
    process.exit(temaSlug === "--help" ? 0 : 1);
  }

  if (mdPath && !fs.existsSync(mdPath)) {
    console.error(`No existe el Markdown: ${mdPath}`);
    process.exit(1);
  }

  const markdown = mdPath ? fs.readFileSync(mdPath, "utf8") : null;
  const safe = slugSeguro(temaSlug ?? path.basename(pdfPedido ?? "enunciado", ".pdf"));
  const fileName = pdfPedido
    ? path.basename(pdfPedido)
    : `madrid-agustinmarquezdev-${safe}.pdf`;
  const destinoDir = pdfPedido ? path.dirname(pdfPedido) : outDir;
  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

  const heading =
    title ??
    (markdown ? tituloDesdeMarkdown(markdown) : null) ??
    `Enunciado: ${temaSlug ?? fileName}`;
  const cuerpoMd = markdown
    ? markdown.replace(/^#\s+.*\r?\n/, "")
    : null;
  const html = fillTemplate(template, {
    TITLE: escapeHtml(`${heading} | ${SITE_DOMAIN}`),
    DOMAIN: SITE_DOMAIN,
    SUBTITLE: "Material de aula · Madrid / online",
    HEADING: escapeHtml(heading),
    LEAD: escapeHtml(
      "Enunciado pedagógico. No es convocatoria oficial. Resuelve en tu IDE con la plantilla del material.",
    ),
    BODY: cuerpoMd
      ? markdownAHtml(cuerpoMd)
      : "Sustituye este bloque por el texto del enunciado (o enlaza este script a la fuente en material/).\n\nCriterios de entrega, restricciones y ejemplo de E/S van aquí.",
    FOOTER: escapeHtml(
      `${SITE_NAME} · ${SITE_DOMAIN} · ${new Date().toISOString().slice(0, 10)}`,
    ),
  });

  const htmlDir = path.join(ROOT, "out", "pdf-enunciados");
  fs.mkdirSync(htmlDir, { recursive: true });
  fs.mkdirSync(destinoDir, { recursive: true });
  const htmlPath = path.join(htmlDir, `${fileName.replace(/\.pdf$/i, "")}.html`);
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

  const pdfPath = pdfPedido ?? path.join(outDir, fileName);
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