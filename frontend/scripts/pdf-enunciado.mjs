#!/usr/bin/env node
/**
 * Genera un PDF de enunciado de práctica/ejercicio (plantilla agustinmarquez.dev).
 *
 * Uso:
 *   node scripts/pdf-enunciado.mjs <tema-slug> [--title "Título"] [--out dir]
 *   node scripts/pdf-enunciado.mjs --md ruta/enunciado.md --pdf ruta/salida.pdf [--title "Título"]
 *
 * Si falta Playwright o los navegadores:
 *   npx playwright install chromium
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHighlighter } from "shiki";
import {
  SITE_DOMAIN,
  HOME_URL,
  fillTemplate,
  loadSharedCss,
  headerHtml,
  footerTemplateHtml,
  emptyHeaderTemplate,
  PDF_MARGINS_ENUNCIADO,
} from "./pdf-shared.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const TEMPLATE_PATH = path.join(__dirname, "pdf-enunciado-template.html");

const TXT_KEYWORDS = [
  "Total caracteres",
  "Normalizados",
  "Total",
];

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

function esMetaCabecera(linea) {
  return /^\*\*(Módulo|Duración|Temas|Curso|Puntuación):\*\*/.test(
    linea.trim(),
  );
}

function parseMetaCabecera(linea) {
  const m = linea
    .trim()
    .match(/^\*\*(Módulo|Duración|Temas|Curso|Puntuación):\*\*\s*(.*)$/);
  if (!m) return null;
  return { clave: m[1], valor: m[2].trim() };
}

const META_ICONOS = {
  Módulo: `<svg class="pdf-meta-icon" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 6h6M5 8.5h6M5 11h4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`,
  Curso: `<svg class="pdf-meta-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 13c1.2-2.2 2.8-3.2 5-3.2S11.8 10.8 13 13" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
  Duración: `<svg class="pdf-meta-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v3.5l2.2 1.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  Puntuación: `<svg class="pdf-meta-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 12V4h2.2l2.6 6.2L10.4 4H13v8h-1.6V6.4L9 12H7.2L4.6 6.4V12H3z" fill="currentColor"/></svg>`,
  Temas: `<svg class="pdf-meta-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M3 8h10M3 12h7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
};

function esParrafoRepo(linea) {
  return /^En este repo\b/i.test(linea.trim());
}

/** Atribuciones / créditos externos: no van al PDF. */
function esParrafoCredito(linea) {
  const t = linea.trim();
  return (
    /^\*\*Fuente:\*\*/i.test(t) ||
    /^Fuente autorizada\b/i.test(t) ||
    /^Adaptado del\b/i.test(t) ||
    /^Estilo inspirado\b/i.test(t) ||
    /apuntesdam\.com/i.test(t) ||
    /\bApuntes DAM\b/i.test(t) ||
    /\bimal3xg\b/i.test(t)
  );
}

function esCriterio(linea) {
  return /^(Un\b|Una\b|Cuenta como\b|Se consideran?\b|Válid[oa]\b|No valen\b|El patrón\b|La letra\b|En este ejercicio\b)/i.test(
    linea.trim(),
  );
}

function esNotaLimite(linea) {
  return /^(Si no hay\b|No compruebes\b|No hace falta\b|Eso no entra\b)/i.test(
    linea.trim(),
  );
}

function esTituloTarea(texto) {
  return /^(Qué debe hacer el programa|Tu programa tiene que)\b/i.test(texto);
}

function etiquetaAntesDeBloque(linea) {
  if (!linea) return null;
  const texto = linea.trim();
  const fichero = texto.match(/^Fichero\s+`([^`]+)`\s*:?\s*$/i);
  if (fichero) {
    return { tipo: "fichero", nombre: fichero[1], etiqueta: texto };
  }
  if (/^Diccionario\s*:?\s*$/i.test(texto)) {
    return { tipo: "diccionario", nombre: "valores.py", etiqueta: texto };
  }
  const nombres = [
    ...texto.matchAll(/`([A-Za-z0-9_.-]+\.(?:txt|py|md|csv|json))`/g),
  ].map((m) => m[1]);
  if (nombres.length > 0) {
    return {
      tipo: "nombre",
      nombre: nombres[nombres.length - 1],
      etiqueta: texto,
    };
  }
  return null;
}

function monacoHtml({ nombre, etiqueta, cuerpoHtml, rolEjemplo }) {
  const tag =
    rolEjemplo === "entrada"
      ? `<p class="pdf-ejemplo-tag">Entrada</p>`
      : rolEjemplo === "salida"
        ? `<p class="pdf-ejemplo-tag">Salida</p>`
        : rolEjemplo === "ejemplo"
          ? `<p class="pdf-ejemplo-tag">Ejemplo</p>`
          : "";
  return [
    `<figure class="pdf-code-fig">`,
    tag,
    etiqueta ? `<p class="pdf-code-label">${inlineHtml(etiqueta)}</p>` : "",
    `<div class="pdf-monaco">`,
    `<div class="pdf-monaco-tab">${escapeHtml(nombre)}</div>`,
    cuerpoHtml,
    `</div>`,
    `</figure>`,
  ]
    .filter(Boolean)
    .join("\n");
}

function nombreBloque(lang, etiquetaInfo) {
  if (etiquetaInfo?.nombre) return etiquetaInfo.nombre;
  if (lang === "python" || lang === "py") return "ejemplo.py";
  if (lang === "java") return "Main.java";
  if (lang === "text" || lang === "") return "ejemplo.txt";
  return `ejemplo.${lang}`;
}

function partirTituloEjercicio(titulo) {
  const match = titulo.match(/^(.*?)\s*\(([^)]*puntos?)\)\s*$/i);
  if (!match) return { titulo, meta: null };
  return { titulo: match[1].trim(), meta: match[2].trim() };
}

function markdownAHtml(md) {
  const lineas = md.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  let lista = null;
  let metaAbierta = false;
  let ventanaAbierta = false;
  let portadaAbierta = false;
  let ejercicioAbierto = false;
  let ejercicioIndex = 0;
  let parasEnEjercicio = 0;
  let tareaAbierta = false;
  let ejemploAbierto = false;
  let figsEnEjemplo = 0;
  let trasEjemplo = false;

  const cerrarLista = () => {
    if (!lista) return;
    html.push(lista === "ol" ? "</ol>" : "</ul>");
    lista = null;
  };

  const abrirPortada = () => {
    if (portadaAbierta) return;
    html.push('<div class="pdf-portada">');
    portadaAbierta = true;
  };

  const cerrarPortada = () => {
    if (!portadaAbierta) return;
    cerrarMeta();
    cerrarVentana();
    html.push("</div>");
    portadaAbierta = false;
  };

  const cerrarMeta = () => {
    if (!metaAbierta) return;
    html.push("</div>");
    metaAbierta = false;
  };

  const cerrarVentana = () => {
    if (!ventanaAbierta) return;
    cerrarLista();
    html.push("</div></aside>");
    ventanaAbierta = false;
  };

  const cerrarTarea = () => {
    if (!tareaAbierta) return;
    cerrarLista();
    html.push("</div></div>");
    tareaAbierta = false;
  };

  const cerrarEjemplo = () => {
    if (!ejemploAbierto) return;
    if (figsEnEjemplo === 1) {
      for (let k = html.length - 1; k >= 0; k -= 1) {
        if (html[k].includes('class="pdf-ejemplo-tag">Entrada')) {
          html[k] = html[k].replace(
            'class="pdf-ejemplo-tag">Entrada',
            'class="pdf-ejemplo-tag">Ejemplo',
          );
          break;
        }
      }
    }
    html.push("</div>");
    ejemploAbierto = false;
    figsEnEjemplo = 0;
    trasEjemplo = true;
  };

  const cerrarEjercicio = () => {
    cerrarEjemplo();
    cerrarTarea();
    if (!ejercicioAbierto) return;
    html.push("</section>");
    ejercicioAbierto = false;
    parasEnEjercicio = 0;
    trasEjemplo = false;
  };

  while (i < lineas.length) {
    const linea = lineas[i];

    if (linea.startsWith("```")) {
      cerrarLista();
      cerrarMeta();
      const lang = linea.slice(3).trim().toLowerCase() || "text";
      const bloque = [];
      i += 1;
      while (i < lineas.length && !lineas[i].startsWith("```")) {
        bloque.push(lineas[i]);
        i += 1;
      }
      const fuente = bloque.join("\n");
      const apertura = i - bloque.length - 1;
      let j = apertura - 1;
      while (j >= 0 && !lineas[j].trim()) j -= 1;
      const etiquetaInfo = j >= 0 ? etiquetaAntesDeBloque(lineas[j]) : null;

      if (
        etiquetaInfo &&
        html.length > 0 &&
        (html[html.length - 1].startsWith("<p>") ||
          html[html.length - 1].includes('class="pdf-relato"') ||
          html[html.length - 1].includes('class="pdf-criterio"'))
      ) {
        html.pop();
      }

      let rolEjemplo = null;
      if (ejemploAbierto) {
        figsEnEjemplo += 1;
        rolEjemplo = figsEnEjemplo === 1 ? "entrada" : "salida";
      }

      const prePlain = `<pre><code>${escapeHtml(fuente)}</code></pre>`;
      html.push(
        monacoHtml({
          nombre: nombreBloque(lang, etiquetaInfo),
          etiqueta: etiquetaInfo?.etiqueta ?? null,
          cuerpoHtml: prePlain,
          rolEjemplo,
        }),
      );
      i += 1;
      continue;
    }

    if (
      /^\|/.test(linea) &&
      i + 1 < lineas.length &&
      /^\|?\s*-+/.test(lineas[i + 1])
    ) {
      cerrarLista();
      cerrarMeta();
      cerrarVentana();
      cerrarTarea();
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
      const esPuntos = filas[0]?.toLowerCase().includes("puntos");
      if (esPuntos) abrirPortada();
      if (esPuntos) html.push('<div class="pdf-puntuacion">');
      html.push('<table class="pdf-table">');
      if (esPuntos) html.push("<caption>Puntuación</caption>");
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
      if (esPuntos) html.push("</div>");
      continue;
    }

    const titulo = linea.match(/^(#{1,3})\s+(.*)$/);
    if (titulo) {
      cerrarLista();
      cerrarMeta();
      const nivel = titulo[1].length;
      const texto = titulo[2].trim();

      if (nivel === 2 && /^instrucciones$/i.test(texto)) {
        cerrarEjercicio();
        cerrarVentana();
        abrirPortada();
        html.push('<aside class="pdf-ventana">');
        html.push('<p class="pdf-ventana-titulo">Instrucciones</p>');
        html.push('<div class="pdf-ventana-cuerpo">');
        ventanaAbierta = true;
        i += 1;
        continue;
      }

      if (nivel === 2 && /^E\d+/i.test(texto)) {
        cerrarPortada();
        cerrarVentana();
        cerrarEjercicio();
        ejercicioIndex += 1;
        const { titulo: tit, meta } = partirTituloEjercicio(texto);
        const primero =
          ejercicioIndex === 1 ? " pdf-ejercicio--primero" : "";
        html.push(`<section class="pdf-ejercicio${primero}">`);
        html.push('<div class="pdf-ejercicio-cabecera">');
        html.push(`<h2>${inlineHtml(tit)}</h2>`);
        if (meta) {
          html.push(
            `<span class="pdf-ejercicio-meta">${escapeHtml(meta)}</span>`,
          );
        }
        html.push("</div>");
        ejercicioAbierto = true;
        parasEnEjercicio = 0;
        trasEjemplo = false;
        i += 1;
        continue;
      }

      if (nivel === 3 && esTituloTarea(texto)) {
        cerrarEjemplo();
        cerrarTarea();
        html.push('<div class="pdf-tarea">');
        html.push(
          `<p class="pdf-tarea-titulo">${escapeHtml(texto)}</p>`,
        );
        html.push('<div class="pdf-tarea-cuerpo">');
        tareaAbierta = true;
        i += 1;
        continue;
      }

      if (nivel === 3 && /^ejemplo$/i.test(texto)) {
        cerrarTarea();
        cerrarEjemplo();
        html.push(`<h3>${inlineHtml(texto)}</h3>`);
        html.push('<div class="pdf-ejemplo">');
        ejemploAbierto = true;
        figsEnEjemplo = 0;
        trasEjemplo = false;
        i += 1;
        continue;
      }

      if (nivel <= 2) {
        cerrarEjemplo();
        cerrarTarea();
        if (nivel === 2) cerrarEjercicio();
      } else {
        cerrarEjemplo();
        cerrarTarea();
      }

      html.push(`<h${nivel}>${inlineHtml(texto)}</h${nivel}>`);
      i += 1;
      continue;
    }

    if (/^-{3,}$/.test(linea.trim())) {
      cerrarLista();
      cerrarMeta();
      cerrarVentana();
      cerrarTarea();
      cerrarEjemplo();
      if (portadaAbierta) {
        i += 1;
        continue;
      }
      html.push("<hr />");
      i += 1;
      continue;
    }

    const item =
      linea.match(/^\s*[-*]\s+(.*)$/) || linea.match(/^\s*\d+\.\s+(.*)$/);
    if (item) {
      cerrarMeta();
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
      cerrarMeta();
      i += 1;
      continue;
    }

    if (esParrafoRepo(linea) || esParrafoCredito(linea)) {
      i += 1;
      continue;
    }

    if (esMetaCabecera(linea)) {
      cerrarLista();
      cerrarVentana();
      abrirPortada();
      const meta = parseMetaCabecera(linea);
      if (!metaAbierta) {
        html.push('<div class="pdf-meta-panel">');
        metaAbierta = true;
      }
      if (meta) {
        const icono = META_ICONOS[meta.clave] ?? META_ICONOS.Temas;
        html.push('<div class="pdf-meta-row">');
        html.push(icono);
        html.push(
          `<span class="pdf-meta-label">${escapeHtml(meta.clave)}</span>`,
        );
        html.push(
          `<span class="pdf-meta-value">${inlineHtml(meta.valor)}</span>`,
        );
        html.push("</div>");
      } else {
        html.push(`<p>${inlineHtml(linea)}</p>`);
      }
      i += 1;
      continue;
    }

    cerrarLista();
    cerrarMeta();

    let proximoFence = false;
    for (let k = i + 1; k < lineas.length; k += 1) {
      if (!lineas[k].trim()) continue;
      proximoFence = lineas[k].startsWith("```");
      break;
    }
    const esEtiquetaBloque =
      Boolean(etiquetaAntesDeBloque(linea)) || /:\s*$/.test(linea.trim());

    if (
      ejemploAbierto &&
      figsEnEjemplo > 0 &&
      !(esEtiquetaBloque && proximoFence)
    ) {
      cerrarEjemplo();
    }
    if (trasEjemplo && ejercicioAbierto) {
      html.push(`<p class="pdf-nota-cierre">${inlineHtml(linea)}</p>`);
      i += 1;
      continue;
    }

    if (esNotaLimite(linea) && ejercicioAbierto) {
      cerrarTarea();
      html.push(`<p class="pdf-nota">${inlineHtml(linea)}</p>`);
      i += 1;
      continue;
    }

    if (ejercicioAbierto && !tareaAbierta && !ejemploAbierto) {
      parasEnEjercicio += 1;
      if (parasEnEjercicio === 1) {
        html.push(`<p class="pdf-relato">${inlineHtml(linea)}</p>`);
        i += 1;
        continue;
      }
      if (esCriterio(linea) || parasEnEjercicio === 2) {
        html.push(`<p class="pdf-criterio">${inlineHtml(linea)}</p>`);
        i += 1;
        continue;
      }
    }

    html.push(`<p>${inlineHtml(linea)}</p>`);
    i += 1;
  }

  cerrarLista();
  cerrarMeta();
  cerrarVentana();
  cerrarEjercicio();
  cerrarPortada();
  return html.join("\n");
}

function langDesdeRuta(mdPath) {
  if (!mdPath) return "Python";
  const norm = mdPath.replace(/\\/g, "/");
  if (/\/python\//i.test(norm)) return "Python";
  if (/\/java\//i.test(norm)) return "Java";
  return "Python";
}

function eyebrowDesdeRuta(mdPath) {
  const lang = langDesdeRuta(mdPath);
  if (!mdPath) return `Examen · ${lang}`;
  const norm = mdPath.replace(/\\/g, "/");
  if (/\/ev2\//i.test(norm)) return `EV2 · examen escrito · ${lang}`;
  if (/\/ev1\//i.test(norm)) return `EV1 · examen escrito · ${lang}`;
  if (/\/ev3\//i.test(norm)) return `EV3 · examen escrito · ${lang}`;
  return `Examen · ${lang}`;
}

function subtitleDesdeRuta(mdPath) {
  const lang = langDesdeRuta(mdPath);
  return `Examen · ${lang}`;
}

function tituloDesdeMarkdown(md) {
  const linea = md.split(/\r?\n/).find((l) => l.startsWith("# "));
  return linea ? linea.replace(/^#\s+/, "").trim() : null;
}

function slugSeguro(slug) {
  return slug.replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "tema";
}

function decodeHtml(text) {
  return text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

/** Texto plano estilo comentario + negrita en etiquetas de salida. */
function highlightTxtComoComentario(source) {
  const lineas = source.split("\n");
  const out = lineas.map((linea) => {
    let resto = linea;
    let html = "";

    const prefijo = resto.match(/^(\d+:)/);
    if (prefijo) {
      html += `<span class="pdf-txt-prefix">${escapeHtml(prefijo[1])}</span>`;
      resto = resto.slice(prefijo[1].length);
    }

    while (resto.length > 0) {
      let mejor = null;
      for (const kw of TXT_KEYWORDS) {
        const idx = resto.indexOf(kw);
        if (idx === -1) continue;
        const alInicio = idx === 0;
        const trasComa =
          idx >= 2 && resto.slice(idx - 2, idx) === ", ";
        if (!alInicio && !trasComa) continue;
        if (
          !mejor ||
          idx < mejor.idx ||
          (idx === mejor.idx && kw.length > mejor.kw.length)
        ) {
          mejor = { kw, idx };
        }
      }
      if (!mejor) {
        html += escapeHtml(resto);
        break;
      }
      if (mejor.idx > 0) html += escapeHtml(resto.slice(0, mejor.idx));
      html += `<span class="pdf-txt-kw">${escapeHtml(mejor.kw)}</span>`;
      resto = resto.slice(mejor.idx + mejor.kw.length);
    }
    return html;
  });

  return `<pre class="pdf-txt"><code>${out.join("\n")}</code></pre>`;
}

let highlighterSingleton = null;

async function getHighlighter() {
  if (!highlighterSingleton) {
    highlighterSingleton = await createHighlighter({
      themes: ["dark-plus"],
      langs: ["python", "java"],
    });
  }
  return highlighterSingleton;
}

/** Colorea bloques Monaco: .py/.java con Shiki, .txt como comentario + etiquetas. */
async function highlightMonacoBlocks(bodyHtml) {
  const highlighter = await getHighlighter();

  return bodyHtml.replace(
    /<div class="pdf-monaco-tab">([^<]*)<\/div>\n<pre><code>([\s\S]*?)<\/code><\/pre>/g,
    (_match, tab, encoded) => {
      const source = decodeHtml(encoded);
      const nombre = String(tab);
      const shikiLang = /\.java$/i.test(nombre)
        ? "java"
        : /\.py$/i.test(nombre)
          ? "python"
          : null;
      if (shikiLang) {
        const highlighted = highlighter.codeToHtml(source, {
          lang: shikiLang,
          theme: "dark-plus",
        });
        const pre = highlighted.replace(
          /class="([^"]*)"/,
          (_m, clases) => `class="${clases}"`,
        );
        return `<div class="pdf-monaco-tab">${tab}</div>\n${pre}`;
      }
      if (/\.txt$/i.test(nombre) || /\.md$/i.test(nombre)) {
        return `<div class="pdf-monaco-tab">${tab}</div>\n${highlightTxtComoComentario(source)}`;
      }
      return `<div class="pdf-monaco-tab">${tab}</div>\n<pre><code>${escapeHtml(source)}</code></pre>`;
    },
  );
}

/**
 * Genera un PDF de enunciado a partir de Markdown.
 * @returns {{ pdfPath: string, htmlPath: string }}
 */
export async function generarEnunciadoPdf({
  mdPath,
  pdfPath: pdfPedido = null,
  title = null,
  outDir = path.join(ROOT, "out", "pdf-enunciados"),
  temaSlug = null,
} = {}) {
  if (mdPath && !fs.existsSync(mdPath)) {
    throw new Error(`No existe el Markdown: ${mdPath}`);
  }

  const markdown = mdPath
    ? fs.readFileSync(mdPath, "utf8").replace(/^\uFEFF/, "")
    : null;
  const safe = slugSeguro(
    temaSlug ?? path.basename(pdfPedido ?? "enunciado", ".pdf"),
  );
  const fileName = pdfPedido
    ? path.basename(pdfPedido)
    : `madrid-agustinmarquezdev-${safe}.pdf`;
  const destinoDir = pdfPedido ? path.dirname(pdfPedido) : outDir;
  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

  const heading =
    title ??
    (markdown ? tituloDesdeMarkdown(markdown) : null) ??
    `Enunciado: ${temaSlug ?? fileName}`;
  const cuerpoMd = markdown ? markdown.replace(/^#\s+.*\r?\n/, "") : null;
  const bodyRaw = cuerpoMd
    ? markdownAHtml(cuerpoMd)
    : "Sustituye este bloque por el texto del enunciado (o enlaza este script a la fuente en material/).";
  const body = cuerpoMd ? await highlightMonacoBlocks(bodyRaw) : bodyRaw;

  const html = fillTemplate(template, {
    TITLE: escapeHtml(`${heading} | ${SITE_DOMAIN}`),
    SHARED_CSS: loadSharedCss(),
    HEADER: headerHtml({
      homeUrl: HOME_URL,
      domain: SITE_DOMAIN,
      subtitle: subtitleDesdeRuta(mdPath),
    }),
    EYEBROW: eyebrowDesdeRuta(mdPath),
    HEADING: escapeHtml(heading),
    BODY: body,
  });

  const htmlDir = path.join(ROOT, "out", "pdf-enunciados");
  fs.mkdirSync(htmlDir, { recursive: true });
  fs.mkdirSync(destinoDir, { recursive: true });
  const htmlPath = path.join(
    htmlDir,
    `${fileName.replace(/\.pdf$/i, "")}.html`,
  );
  fs.writeFileSync(htmlPath, html, "utf8");

  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    const err = new Error(
      "Playwright no está instalado. En frontend/: npm install -D playwright",
    );
    err.htmlPath = htmlPath;
    throw err;
  }

  const pdfPath = pdfPedido ?? path.join(outDir, fileName);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${htmlPath.replace(/\\/g, "/")}`, {
      waitUntil: "networkidle",
    });
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: emptyHeaderTemplate(),
      footerTemplate: footerTemplateHtml(),
      margin: PDF_MARGINS_ENUNCIADO,
    });
  } finally {
    await browser.close();
  }

  return { pdfPath, htmlPath };
}

async function main() {
  const { temaSlug, title, outDir, mdPath, pdfPath: pdfPedido } = parseArgs(
    process.argv.slice(2),
  );

  if ((!temaSlug && !mdPath) || temaSlug === "--help") {
    console.log(`Uso: node scripts/pdf-enunciado.mjs <tema-slug> [--title "Título"] [--out dir]
       node scripts/pdf-enunciado.mjs --md ruta/enunciado.md --pdf ruta/salida.pdf [--title "Título"]

Salida por defecto: frontend/out/pdf-enunciados/madrid-agustinmarquezdev-<tema>.pdf

Requisitos: playwright + chromium; dependencia shiki en frontend/.
`);
    process.exit(temaSlug === "--help" ? 0 : 1);
  }

  try {
    const { pdfPath, htmlPath } = await generarEnunciadoPdf({
      mdPath,
      pdfPath: pdfPedido,
      title,
      outDir,
      temaSlug,
    });
    console.log(`PDF: ${pdfPath}`);
    console.log(`HTML (revisión): ${htmlPath}`);
  } catch (err) {
    console.error(err.message || err);
    if (err.htmlPath) {
      console.log(`Plantilla HTML escrita en: ${err.htmlPath}`);
    }
    if (String(err).includes("Executable doesn't exist")) {
      console.error(
        "\nEjecuta: npx playwright install chromium\nLuego repite el script.",
      );
    }
    process.exit(1);
  }
}

const isDirectRun = process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
