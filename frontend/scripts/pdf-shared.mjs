/**
 * Piezas compartidas para PDF (constantes, cabecera, pie Playwright, CSS).
 * Editar aquí para que enunciados y chuletarios sigan el mismo estilo.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHARED_CSS_PATH = path.join(__dirname, "pdf-shared.css");

/** Alineado con SITE / Footer de frontend/app/lib/site.ts */
export const SITE_DOMAIN = "agustinmarquez.dev";
export const SITE_NAME = "Agustín Márquez";
export const SITE_ORIGIN = `https://${SITE_DOMAIN}`;
export const HOME_URL = SITE_ORIGIN;
export const EXAMENES_URL = `${SITE_ORIGIN}/clases/python/examenes`;
export const RESERVAR_URL = `${SITE_ORIGIN}/clases/reservar`;

/** Margen inferior para el pie Playwright (chrome oscuro + copyright + página). */
export const PDF_FOOTER_MARGIN = "17mm";

/** Enunciado: cabecera fija a sangre; pie en margen Playwright. */
export const PDF_MARGINS_ENUNCIADO = {
  top: "0",
  bottom: PDF_FOOTER_MARGIN,
  left: "0",
  right: "0",
};

/** Chuletario: mismo sangrado crema y pie que el enunciado. */
export const PDF_MARGINS_CHULETARIO = {
  top: "0",
  bottom: PDF_FOOTER_MARGIN,
  left: "0",
  right: "0",
};

export function loadSharedCss() {
  return fs.readFileSync(SHARED_CSS_PATH, "utf8");
}

export function fillTemplate(html, vars) {
  let out = html;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{{${key}}}`, value);
  }
  return out;
}

/** Misma línea que `.s-footer-copy` en la web. */
export function copyrightLine(year = new Date().getFullYear()) {
  return `© ${year} ${SITE_NAME}. Todos los derechos reservados.`;
}

/**
 * Pie Playwright: mismo fondo/tipografía que la cabecera oscura.
 * Copyright centrado + número de página.
 */
export function footerTemplateHtml(year = new Date().getFullYear()) {
  const copy = copyrightLine(year)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  return `<div style="width:100%;box-sizing:border-box;background:#18181a;border-top:1px solid #4a4d50;padding:3.2mm 14mm 2.8mm;font-family:'Schibsted Grotesk',system-ui,sans-serif;font-size:12px;line-height:1.35;font-weight:500;color:#e8e3d5;text-align:center;-webkit-print-color-adjust:exact;print-color-adjust:exact;">
  <span>${copy}</span>
  <span style="margin:0 0.5em;opacity:0.55;color:#9fa4a8;">·</span>
  <span class="pageNumber"></span>
</div>`;
}

export function emptyHeaderTemplate() {
  return "<div></div>";
}

/** Cabecera fija reutilizable (marca + subtítulo). */
export function headerHtml({
  homeUrl = HOME_URL,
  domain = SITE_DOMAIN,
  subtitle = "",
} = {}) {
  const sub = String(subtitle)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
  return `<header class="pdf-chrome pdf-chrome--header">
    <a class="pdf-brand" href="${homeUrl}">
      <svg class="pdf-brand-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="8" fill="#F3EFE6" />
        <text x="32" y="44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="36" font-weight="700" fill="#007ACC">A</text>
      </svg>
      <span class="pdf-brand-domain">${domain}</span>
    </a>
    <p class="pdf-chrome-meta">${sub}</p>
  </header>`;
}
